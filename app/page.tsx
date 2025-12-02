import Mainpage from "@/feature/components/Mainpage";
import Link from "next/link";

const page = () => {
  return (
    <div>
      <Link href="/QuaeryPage">click for Another (Quaery) method 👉</Link>
      <Mainpage />
    </div>
  );
};

export default page;
