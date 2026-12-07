import styles from "./RegisterForm.module.scss";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Api from "../../../api/api";
import EmailIcon from "../../../assets/icons/email.svg?react";
import UserIcon from "../../../assets/icons/user.svg?react";
import PasswordIcon from "../../../assets/icons/password.svg?react";
import { Button } from "../../Button/Button";
import { useMemo, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { queryClient } from "../../../api/queryClient";
import { FormField } from "../FormField/FormField";

type RegisterUserForm = {
  email: string;
  name: string;
  surname: string;
  password: string;
  confirmPassword: string;
};

const registerUserWrapper = (data: RegisterUserForm) => {
  return Api.registerUser(data.email, data.name, data.surname, data.password);
};

interface RegisterFormProps {
  handleRegistrationSuccess: () => void;
}

export const RegisterForm = ({
  handleRegistrationSuccess,
}: RegisterFormProps) => {
  const { t } = useTranslation();
  const [serverSuccess, setServerSuccess] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const registerSchema = useMemo(
    () =>
      z
        .object({
          email: z.string().email(t("validation.email")),
          name: z
            .string()
            .regex(/^[a-zA-Zа-яА-ЯЁё\s\-]+$/, t("validation.invalidChars"))
            .max(20, t("validation.nameMax")),
          surname: z
            .string()
            .regex(/^[a-zA-Zа-яА-ЯЁё\s\-]+$/, t("validation.invalidChars"))
            .max(20, t("validation.surnameMax")),
          password: z.string().min(8, t("validation.passwordMin")),
          confirmPassword: z.string().min(8, t("validation.passwordMin")),
        })
        .refine((data) => data.password === data.confirmPassword, {
          message: t("validation.passwordMatch"),
          path: ["confirmPassword"],
        }),
    [t]
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RegisterUserForm>({
    resolver: zodResolver(registerSchema),
  });

  const registerMutation = useMutation(
    {
      mutationFn: registerUserWrapper,
      onSuccess() {
        setServerSuccess(t("auth.registerRedirect"));
        setServerError(null);
        queryClient.invalidateQueries({ queryKey: ["users", "me"] });
        reset();
        handleRegistrationSuccess();
      },
      onError(error) {
        console.log("Ошибка регистрации:", error.message);
        setServerSuccess(null);

        if (error?.message) {
          setServerError(error.message);
        } else {
          setServerError(t("auth.registerFailed"));
        }
      },
    }
  );

  return (
    <form
      className={styles.register__form}
      onSubmit={handleSubmit((data) => {
        registerMutation.mutate(data);
      })}
    >
      <h3 className={styles.register__title}>{t("auth.register")}</h3>
      <FormField
        errorMessage={errors.email?.message}
        icon={<EmailIcon />}
        serverError={serverError}
      >
        <input {...register("email")} placeholder={t("common.email")} />
      </FormField>
      <FormField errorMessage={errors.name?.message} icon={<UserIcon />}>
        <input {...register("name")} placeholder={t("auth.name")} />
      </FormField>
      <FormField errorMessage={errors.surname?.message} icon={<UserIcon />}>
        <input {...register("surname")} placeholder={t("auth.surname")} />
      </FormField>
      <FormField
        errorMessage={errors.password?.message}
        icon={<PasswordIcon />}
      >
        <input
          type="password"
          {...register("password")}
          placeholder={t("common.password")}
        />
      </FormField>
      <FormField
        errorMessage={errors.confirmPassword?.message}
        icon={<PasswordIcon />}
      >
        <input
          type="password"
          {...register("confirmPassword")}
          placeholder={t("auth.confirmPassword")}
        />
      </FormField>

      <Button
        text={t("auth.createAccount")}
        isLoading={registerMutation.isPending}
      />

      {serverError && (
        <span className={styles.register__error}>{serverError}</span>
      )}
    </form>
  );
};
