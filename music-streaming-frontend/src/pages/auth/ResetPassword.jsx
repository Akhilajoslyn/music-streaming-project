import { useEffect } from "react";

import { Link, useNavigate, useParams } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";

import { useForm } from "react-hook-form";

import toast from "react-hot-toast";

import Card from "../../components/common/Card";
import Logo from "../../components/common/Logo";
import Button from "../../components/common/Button";
import PasswordInput from "../../components/forms/PasswordInput";

import { resetPasswordThunk } from "../../redux/thunks/authThunk";

import {
    clearError,
    clearSuccessMessage,
} from "../../redux/slices/authSlice";

function ResetPassword() {

    const dispatch = useDispatch();

    const navigate = useNavigate();

    const { token } = useParams();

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

        watch,

        formState: {

            errors,

        },

    } = useForm();

    const password = watch("password");

    const onSubmit = (data) => {

        dispatch(

            resetPasswordThunk({

                token,

                data: {

                    password: data.password,

                },

            })

        );

    };

    useEffect(() => {

        if (error) {

            toast.error(error);

            dispatch(clearError());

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

                        Reset Password

                    </h2>

                    <p className="text-gray-400 mt-2">

                        Create your new password.

                    </p>

                </div>

                <form

                    onSubmit={handleSubmit(onSubmit)}

                    className="space-y-5"

                >

                    <PasswordInput

                        label="New Password"

                        placeholder="Enter new password"

                        autoComplete="new-password"

                        {...register(

                            "password",

                            {

                                required:

                                    "Password is required",

                                minLength: {

                                    value: 6,

                                    message:

                                        "Password must be at least 6 characters",

                                },

                            }

                        )}

                        error={

                            errors.password?.message

                        }

                    />

                    <PasswordInput

                        label="Confirm Password"

                        placeholder="Confirm new password"

                        {...register(

                            "confirmPassword",

                            {

                                required:

                                    "Confirm Password is required",

                                validate: (

                                    value

                                ) =>

                                    value === password ||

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

                        Reset Password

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

export default ResetPassword;