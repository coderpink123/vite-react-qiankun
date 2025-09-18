import { useNavigate } from "react-router";

export default function Home() {
  const navigate = useNavigate();

  return <div onClick={() => navigate("/home")}>Home</div>;
}
