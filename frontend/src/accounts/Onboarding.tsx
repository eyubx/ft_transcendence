import { useNavigate, useSearchParams } from "react-router";
import { useEffect, useState } from "react"

const Onboarding = () => {
    const [query] = useSearchParams();
    const navigate = useNavigate();

    const [token] = useState(() => query.get("token") ?? "");
    const [fetchingToken, setFetchingToken] = useState<boolean | null>(null)

    useEffect(() => {
        navigate('/accounts/onboarding', { replace: true });
    }, [navigate])

    if (token.length === 0) {
        return (
            <div className="text-center space-y-4">
                <p>This link is invalid or has expired. Ask your manager for a new one.</p>
                <Link to="/accounts/login" className="underline">Back to login</Link>
            </div>
        )
    }
    // if (fetchingToken === true)
    return (<>sd</>)

}

export default Onboarding;