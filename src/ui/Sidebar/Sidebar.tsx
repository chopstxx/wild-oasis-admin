import { Logo } from "@/ui/Logo/Logo";
import { StyledSidebar } from "./Sidebar.styles";
import { MainNav } from "@/ui/MainNav/MainNav";

export function Sidebar() {
  return (
    <StyledSidebar>
      <Logo />
      <MainNav />
    </StyledSidebar>
  );
}
