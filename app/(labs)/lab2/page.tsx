import Lab2 from "./components/Lab2/Lab2";
import { getMasks } from "./actions";

export const dynamic = "force-dynamic";

const Page = async () => {
    const { masks, error } = await getMasks();
    return <Lab2 initialMasks={masks} dbError={error} />;
};

export default Page;
