package com.ordex.backend.common.sse.service;

import com.ordex.backend.common.enums.EventType;
import com.ordex.backend.common.enums.UserRole;
import com.ordex.backend.common.exception.ApiException;
import com.ordex.backend.common.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

@Service
@RequiredArgsConstructor
public class SseService {

    private record Client (String connectionId ,
                           UserRole role ,
                           SseEmitter emitter){}
    private final Map<Long, Map<String, Client>> emitters = new ConcurrentHashMap<>();
    private final UserRepository userRepository;

    public SseEmitter connectService(long userId) {

        UserRole role = userRepository.findRoleByUserId(userId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "USER_NOT_FOUND"));
        String connectionId = UUID.randomUUID().toString();
        SseEmitter emitter = new SseEmitter(0L);
        Client client = new Client(connectionId, role, emitter);

        emitter.onCompletion(() -> removeConnection(userId, client));
        emitter.onTimeout(() -> removeConnection(userId, client));
        emitter.onError((e) -> {
            removeConnection(userId, client);
            emitter.complete();
        });

        emitters.compute(userId, (id, connectionMap) ->
        {
            if (connectionMap == null) {
                connectionMap = new ConcurrentHashMap<>();
            }
            connectionMap.put(connectionId, client);
            return connectionMap;
        });

        try {
            emitter.send(SseEmitter.event().comment("connected"));
        } catch (IOException | IllegalStateException e) {
            removeConnection(userId, client);
        }
        return emitter;
    }

    public void sendEvent(Long userId, List<UserRole> role , EventType eventName, Object dataEvent) {

        emitters.forEach( (id, connectionMap) -> {
                if (id.equals(userId) && eventName == EventType.TABLE_NEEDS_ATTENTION)
                    return;
                connectionMap.forEach((connectionId, client) -> {
                    if (!role.contains(client.role))
                        return;
                   sendToClient(id, client, eventName, dataEvent);
                });
        });
    }

    public void sendToUser(Long recipientId, EventType eventName, Object payload) {
        var connections = emitters.get(recipientId);
        if (connections == null) return;
        connections.values().forEach(client -> sendToClient(recipientId, client, eventName, payload));
    }

    // A user is online while at least one of their SSE connections is open.
    public boolean isConnected(long userId) {
        return emitters.containsKey(userId);
    }

    // Detects closed tabs and dropped networks: a failed ping removes the dead connection,
    // so the user goes offline within one interval. Also keeps idle streams open behind nginx.
    @Scheduled(fixedRate = 25_000)
    public void heartbeat() {
        emitters.forEach((userId, connectionMap) ->
                connectionMap.values().forEach(client -> {
                    try {
                        client.emitter.send(SseEmitter.event().comment("ping"));
                    } catch (IOException | IllegalStateException exception) {
                        removeConnection(userId, client);
                    }
                }));
    }

    private void sendToClient(long userId, Client client, EventType eventName, Object payload) {
        try {
            client.emitter.send(SseEmitter.event().name(eventName.name()).data(payload, MediaType.APPLICATION_JSON));
        } catch (IOException | IllegalStateException exception) {
            removeConnection(userId, client);
        }
    }

    private void removeConnection(long userId, Client client) {
        emitters.computeIfPresent(userId , (id, connectionMap) -> {
                connectionMap.remove(client.connectionId, client);
                client.emitter.complete();
                return connectionMap.isEmpty() ? null : connectionMap;

        });
    }

}
