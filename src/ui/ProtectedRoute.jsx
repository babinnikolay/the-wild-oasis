import { useUser } from "../features/authentication/userUser.js";
import Spinner from "./Spinner.jsx";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const FullPage = styled.div`
  height: 100vh;
  background-color: var(--color-grey-50);
  display: flex;
  align-items: center;
  justify-content: center;
`;

function ProtectedRoute({ children }) {
  const navigate = useNavigate();

  // load aud user
  const { user, isLoading, isAuthenticated } = useUser();

  // no auth
  useEffect(() => {
    if (!isAuthenticated && !isLoading) navigate("/login");
  }, [isAuthenticated, isLoading, navigate]);

  // waiting
  if (isLoading)
    return (
      <FullPage>
        <Spinner />
      </FullPage>
    );

  // render
  return children;
}

export default ProtectedRoute;
