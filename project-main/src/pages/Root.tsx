import { useNavigate } from "react-router";

export default function Root() {
  const navigate = useNavigate();
  return (
    <>
      Root
      <button onClick={() => navigate("/mos-eib")}>进入子应用</button>
    </>
  );
}
