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

import { registerThunk } from "../../redux/thunks/authThunk";

import { clearError } from "../../redux/slices/authSlice";

function Register() {

    const dispatch = useDispatch();

    const navigate = useNavigate();

    const {

        loading,

        error,

        isAuthenticated,

    } = useSelector(

        (state) => state.auth

    );

    const {

        register,

        handleSubmit,

        watch,

        formState: {

            errors,

        },

    } = useForm();

    const password = watch("password");

    const onSubmit = (data) => {

        delete data.confirmPassword;

        dispatch(

            registerThunk(data)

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

            toast.success(

                "Registration Successful"

            );

            navigate("/");

        }

    }, [isAuthenticated]);

    return (

        <Card className="w-full max-w-lg">

            <div className="space-y-6">

                <Logo large />

                <div className="text-center">

                    <h2 className="text-3xl font-bold text-white">

                        Create Account

                    </h2>

                    <p className="text-gray-400 mt-2">

                        Join Musicify and enjoy unlimited music

                    </p>

                </div>

                <form

                    onSubmit={handleSubmit(onSubmit)}

                    className="space-y-5"

                >

                    <Input

                        label="Full Name"

                        placeholder="Enter your full name"

                        {...register(

                            "name",

                            {

                                required:

                                    "Name is required",

                            }

                        )}

                        error={

                            errors.name?.message

                        }

                    />

                    <Input

                        label="Email Address"

                        type="email"

                        placeholder="Enter your email"

                        {...register(

                            "email",

                            {

                                required:

                                    "Email is required",

                            }

                        )}

                        error={

                            errors.email?.message

                        }

                    />

                    <PasswordInput

                        label="Password"

                        placeholder="Create password"

                        autoComplete="new-password"

                        {...register(

                            "password",

                            {

                                required:

                                    "Password is required",

                                minLength: {

                                    value: 6,

                                    message:

                                        "Minimum 6 characters",

                                },

                            }

                        )}

                        error={

                            errors.password?.message

                        }

                    />

                    <PasswordInput

                        label="Confirm Password"

                        placeholder="Confirm password"

                        {...register(

                            "confirmPassword",

                            {

                                required:

                                    "Confirm Password is required",

                                validate: (

                                    value

                                ) =>

                                    value ===

                                        password ||

                                    "Passwords do not match",

                            }

                        )}

                        error={

                            errors.confirmPassword?.message

                        }

                    />

                    <Button

                        type="submit"

                        loading={loading}

                    >

                        Create Account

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

                    Already have an account?

                    <Link

                        to="/login"

                        className="ml-2 text-green-400 hover:text-green-300"

                    >

                        Login

                    </Link>

                </p>

            </div>

        </Card>

    );

}

export default Register;