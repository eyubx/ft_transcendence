import { Link, useNavigate, useSearchParams } from "react-router";
import { useEffect, useState } from "react"
import { useMutation } from "@tanstack/react-query";
import { completeOnboarding } from "./api";

const PasswordStep = () => {
    return (<>password step <button onClick={() => {}}>next</button></>)
}

const PinStep = () => {
    // I'll call reusable component PinForm here.
    return (<></>)
}

const OnboardingForm = (token: string, isPinRequired: boolean) => {

    const [step, setStep] = useState<1 | 2 | 3>(1);


    const { mutate, isPending, error } = useMutation({
        mutationKey: ["completeOnboarding"],
        mutationFn: completeOnboarding
    });


    const handleSubmit = () => {
        // mutate
    }

    
    return (

            <div className="select-none min-h-screen flex flex-col items-center justify-center px-6">
                { step === 1 && <PasswordStep  />}
                { step === 2 && isPinRequired === true && <PinStep /> }
            <button onClick={() => {
                setStep(prev => (prev == 1 ? 1 : prev - 1))
            }}>previous</button> - <button  onClick={() => {
                setStep(prev => (prev == 2 ? 2 : prev + 1))
            }}>next</button>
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