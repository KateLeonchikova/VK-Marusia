import styles from "./LoginForm.module.scss";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormField } from "../FormField/FormField";
import EmailIcon from "../../../assets/icons/email.svg?react";
import PasswordIcon from "../../../assets/icons/password.svg?react";
import { Button } from "../../Button/Button";
import Api from "../../../api/api";
import { useForm } from "react-hook-form";
import { useMemo, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { queryClient } from "../../../api/queryClient";

type LoginUserForm = {
  email: string;
  password: string;
};

const loginUserWrapper = (data: LoginUserForm) => {
  return Api.loginUser(data.email, data.password);
};

interface LoginFormProps {
  handleLoginSuccess: (userName: string) => void;
}

export const LoginForm = ({ handleLoginSuccess }: LoginFormProps) => {
  const { t } = useTranslation();
  const [serverError, setServerError] = useState<string | null>(null);
  const loginSchema = useMemo(
    () =>
      z.object({
        email: z.string().email(t("validation.email")),
        password: z.string().min(8, t("validation.passwordMin")),
      }),
    [t]
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginUserForm>({
    resolver: zodResolver(loginSchema),
    mode: "onSubmit",
  });

  const loginMutation = useMutation(
    {
      mutationFn: loginUserWrapper,
      onSuccess: async () => {
        setServerError(null);
        const user = await Api.fetchUser();
        queryClient.setQueryData(["user"], user);
        handleLoginSuccess(user.name);
      },
      onError: (error) => {
        setServerError(error.message);
      },
    }
  );

  const handleInputChange = () => {
    setServerError(null);
  };

  return (
    <form
      className={styles.login__form}
      onSubmit={handleSubmit((data) => loginMutation.mutate(data))}
    >
      <FormField
        errorMessage={errors.email?.message}
        icon={<EmailIcon />}
        serverError={serverError}
      >
        <input
          placeholder={t("common.email")}
          {...register("email")}
          onChange={(e) => {
            register("email").onChange(e);
            handleInputChange();
          }}
        />
      </FormField>

      <FormField
        errorMessage={errors.password?.message}
        icon={<PasswordIcon />}
        serverError={serverError}
      >
        <input
          type="password"
          placeholder={t("common.password")}
          {...register("password")}
          onChange={(e) => {
            register("password").onChange(e);
            handleInputChange();
          }}
        />
      </FormField>

      <Button text={t("common.login")} isLoading={loginMutation.isPending} />

      {serverError && <div className={styles.login__error}>{serverError}</div>}
    </form>
  );
};
