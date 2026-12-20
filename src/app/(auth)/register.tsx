import useAuthStore from "@/stores/auth.store";
import { useState } from "react";

export default function Register(){
    const {register, loading} = useAuthStore();
    const [state, setState] = useState({
        email: '',
        password: '',
        loading: false,
        error: '',
        showPassword: false,
    });

    return (
        <>
        </>
    )
}