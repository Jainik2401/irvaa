import Redirect from "@/components/Redirect";
import { authLinks } from "@/lib/site-config";

export default function LoginRedirect() {
  return <Redirect to={authLinks.signIn} />;
}
