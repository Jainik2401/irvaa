import Redirect from "@/components/Redirect";
import { authLinks } from "@/lib/site-config";

export default function RegisterRedirect() {
  return <Redirect to={authLinks.signUp} />;
}
