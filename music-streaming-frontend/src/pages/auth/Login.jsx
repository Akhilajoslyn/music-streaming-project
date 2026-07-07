import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";

import Card from "../../components/common/Card";
import Logo from "../../components/common/Logo";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import PasswordInput from "../../components/forms/PasswordInput";
import GoogleButton from "../../components/forms/GoogleButton";

import {
    loginThunk,
} from "../../redux/thunks/authThunk";

import {
    clearError,
} from "../../redux/slices/authSlice";

function Login() {

    const dispatch = useDispatch();

    const navigate = useNavigate();

    const {
        loading,
        error,
        isAuthenticated,
        user,
    } = useSelector(
        (state) => state.auth
    );

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => {

        dispatch(
            loginThunk(data)
        );

    };

    useEffect(() => {

        if (error) {

            toast.error(error);

            dispatch(
                clearError()
            );

        }

    }, [error]);

    useEffect(() => {

        if (isAuthenticated) {

            toast.success("Login Successful");

            if (user?.role === "ADMIN") {

                navigate("/admin");

            } else {

                navigate("/");

            }

        }

    }, [isAuthenticated, user, navigate]);

    return (

        <Card className="w-full max-w-lg">

            <div className="space-y-6">

                <Logo large />

                <div className="text-center">

                    <h2 className="text-3xl font-bold text-white">

                        Welcome Back

                    </h2>

                    <p className="text-gray-400 mt-2">

                        Login to continue your music journey

                    </p>

                </div>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-5"
                >

                    <Input

                        label="Email Address"

                        type="email"

                        placeholder="Enter your email"

                        {...register("email", {

                            required: "Email is required",

                        })}

                        error={errors.email?.message}

                    />

                    <PasswordInput

                        label="Password"

                        placeholder="Enter your password"

                        autoComplete="current-password"

                        {...register("password", {

                            required: "Password is required",

                        })}

                        error={errors.password?.message}

                    />

                    <div className="flex justify-end">

                        <Link

                            to="/forgot-password"

                            className="text-green-400 hover:text-green-300"

                        >

                            Forgot Password?

                        </Link>

                    </div>

                    <Button

                        type="submit"

                        loading={loading}

                    >

                        Login

                    </Button>

                </form>

                <div className="flex items-center gap-4">

                    <div className="flex-1 h-px bg-zinc-700"></div>

                    <span className="text-gray-500">

                        OR

                    </span>

                    <div className="flex-1 h-px bg-zinc-700"></div>

                </div>

                <GoogleButton />

                <p className="text-center text-gray-400">

                    Don't have an account?

                    <Link

                        to="/register"

                        className="ml-2 text-green-400 hover:text-green-300"

                    >

                        Register

                    </Link>

                </p>

            </div>

        </Card>

    );

}

export default Login;