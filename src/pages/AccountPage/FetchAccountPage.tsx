import Api from "../../api/api";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AccountPage } from "./AccountPage";
import { queryClient } from "../../api/queryClient";
import { UnauthorizedError } from "../../api/auth/fetchUser";
import { useAuthModal } from "../../components/Modal/AuthModal/AuthModalContext";
import { Loader } from "../../components/Loader/Loader";
import { ErrorMessage } from "../../components/ErrorMessage/ErrorMessage";

const FetchAccountPage = () => {
  const navigate = useNavigate();
  const { setUserName, showModal } = useAuthModal();
  const accountQuery = useQuery(
    {
      queryFn: () => Api.fetchUser(),
      queryKey: ["user"],
      retry: (failureCount, error) =>
        !(error instanceof UnauthorizedError) && failureCount < 3,
    },
    queryClient
  );

  useEffect(() => {
    if (!(accountQuery.error instanceof UnauthorizedError)) return;

    setUserName(null);
    showModal();
    navigate("/", { replace: true });
  }, [accountQuery.error, navigate, setUserName, showModal]);

  if (accountQuery.error instanceof UnauthorizedError) {
    return <Loader />;
  }

  switch (accountQuery.status) {
    case "pending":
      return <Loader />;

    case "success":
      return <AccountPage account={accountQuery.data} />;

    case "error":
      return <ErrorMessage onRetry={() => accountQuery.refetch()} />;
  }
};

export default FetchAccountPage;
