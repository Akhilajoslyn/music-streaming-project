import { useEffect } from "react";

import { Link, useNavigate } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";

import { useForm } from "react-hook-form";

import toast from "react-hot-toast";

import Card from "../../components/common/Card";
import Logo from "../../components/common/Logo";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";

import { forgotPasswordThunk } from "../../redux/thunks/authThunk";

import {
    clearError,
    clearSuccessMessage,
} from "../../redux/slices/authSlice";

function ForgotPassword() {

    const dispatch = useDispatch();

    const navigate = useNavigate();

    const {

        loading,

        error,

        successMessage,

    } = useSelector(

        (state) => state.auth

    );

    const {

        register,

        handleSubmit,

        formState: {

            errors,

        },

    } = useForm();

    const onSubmit = (data) => {

        dispatch(

            forgotPasswordThunk(data)

        );

    };

    useEffect(() => {

        if (error) {

            toast.error(error);

            dispatch(

                clearError()

            );

        }

    }, [error, dispatch]);

    useEffect(() => {

        if (successMessage) {

            toast.success(successMessage);

            dispatch(

                clearSuccessMessage()

            );

            setTimeout(() => {

                navigate("/login");

            }, 1500);

        }

    }, [

        successMessage,

        dispatch,

        navigate,

    ]);

    return (

        <Card className="w-full max-w-lg">

            <div className="space-y-6">

                <Logo large />

                <div className="text-center">

                    <h2 className="text-3xl font-bold text-white">

                        Forgot Password

                    </h2>

                    <p className="text-gray-400 mt-2">

                        Enter your email to receive a password reset link.

                    </p>

                </div>

                <form

                    onSubmit={handleSubmit(onSubmit)}

                    className="space-y-5"

                >

                    <Input

                        label="Email Address"

                        type="email"

                        placeholder="Enter your registered email"

                        {...register(

                            "email",

                            {

                                required:

                                    "Email is required",

                                pattern: {

                                    value: /^\S+@\S+$/i,

                                    message:

                                        "Please enter a valid email",

                                },

                            }

                        )}

                        error={

                            errors.email?.message

                        }

                    />

                    <Button

                        type="submit"

                        loading={loading}

                    >

                        Send Reset Link

                    </Button>

                </form>

                <div className="text-center">

                    <Link

                        to="/login"

                        className="text-green-400 hover:text-green-300 font-medium"

                    >

                        ← Back to Login

                    </Link>

                </div>

            </div>

        </Card>

    );

}

export default ForgotPassword;