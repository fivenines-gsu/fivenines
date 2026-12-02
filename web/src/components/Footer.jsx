import { config } from "../config";
import Uptime from "./Uptime";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 text-sm text-dim md:flex-row md:items-start md:justify-between">
        <div>
          <div className="font-mono font-bold text-phos">99.999% · FIVE NINES</div>
          <p className="mt-2 max-w-md">
            Cloud Native &amp; Systems Engineering Society. A proposed student organization at Georgia State University,
            Atlanta Campus.
          </p>
          <div className="mt-4"><Uptime /></div>
        </div>
        <div className="max-w-md space-y-2 text-xs">
          {config.githubUrl && (
            <p>
              <a className="text-phos underline underline-offset-4" href={config.githubUrl} target="_blank" rel="noreferrer">
                GitHub organization
              </a>
            </p>
          )}
          <p>
            Pending registration. This is not an official Georgia State University website, and the organization does not
            speak for the University.
          </p>
          <p>Kubernetes, CKA, CKAD, Security+ and other names are trademarks of their respective owners.</p>
        </div>
      </div>
    </footer>
  );
}
