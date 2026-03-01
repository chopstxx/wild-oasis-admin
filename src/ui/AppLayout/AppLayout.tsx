import { Outlet } from "react-router-dom";
import { StyledAppLayout, Main } from "./AppLayout.styles";
import { Sidebar } from "../Sidebar/Sidebar";
import { Header } from "../Header/Header";

export function AppLayout() {
  return (
    <StyledAppLayout>
      <Sidebar />
      <Header />
      <Main>
        <Outlet />
      </Main>
    </StyledAppLayout>
  );
}
