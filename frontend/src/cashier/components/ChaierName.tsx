
export function usersLoader()
{
    const response = fetch('http://localhost:3000/api/users');

    if (!response.ok)
    {
        throw new Error('Failed to fetch users');
    }
    return response.json();
}


export default function ChaierName()
{

}