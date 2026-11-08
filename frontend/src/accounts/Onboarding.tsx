import { Link, useNavigate, useSearchParams } from "react-router";
import { useEffect, useState } from "react"
import { useMutation } from "@tanstack/react-query";
import { completeOnboarding, validateOnboarding } from "./api";
import { Button } from "@/app/components/ui/button";
import { ButtonGroup } from "@/app/components/ui/button-group";
import type { useAuthStore } from "./authStore";

const PasswordStep = () => {
    return (<div>password step</div>)
}

const PinStep = () => {
    // I'll call reusable component PinForm here.
    return (<div>PIN step</div>)
}

const OnboardingForm = ({ token, isPinRequired }: { token: string, isPinRequired: boolean }) => {
    const [step, setStep] = useState<1 | 2 | 3>(1);

    // const { mutate, isPending, error } = useMutation({
    //     mutationKey: ["completeOnboarding"],
    //     mutationFn: completeOnboarding
    // });
    useEffect(() => {
        const verifyToken = async () => {
            await validateOnboarding(token);
        }
        verifyToken()
    }, []);

    const handleSubmit = () => {
        // mutate
    }


    return (

        <div className="select-none min-h-screen flex flex-col items-center justify-center px-6">
            token is {token}
            {step === 1 && <PasswordStep />}
            {step === 2 && isPinRequired === true && <PinStep />}
            <ButtonGroup>
                <Button onClick={() => {
                    setStep((prev) => (prev == 1 ? prev : prev - 1))
                }}>previous</Button> <Button onClick={() => {
                    setStep(prev => (prev == 2 ? prev : prev + 1))
                }}>next</Button>
            </ButtonGroup>
        </div>

    );
}


const Onboarding = () => {
    const [query] = useSearchParams();
    const navigate = useNavigate();

    const [token] = useState(() => query.get("token") ?? "");
    const [fetchingToken, setFetchingToken] = useState<boolean>(false)
    const [isPinRequired, setIsPinRequired] = useState<boolean>(false)

    useEffect(() => {
        console.log("hiding the token uhuhu");
        
        navigate('/accounts/onboarding', { replace: true });
    }, [navigate])

    const verifyToken = () => {
        setFetchingToken(true);

        setIsPinRequired(true);

    };

    if (fetchingToken === false && token.length === 0) {
        return (
            <div className="text-center space-y-4">
                <p>This link is invalid or has expired. Ask your manager for a new one.</p>
                <Link to="/accounts/login" className="underline">Back to login</Link>
            </div>
        )
    }
    if (fetchingToken === true)
        return <>verifying your request...</>
    return <OnboardingForm token={token} isPinRequired={isPinRequired} />
}

export default Onboarding;