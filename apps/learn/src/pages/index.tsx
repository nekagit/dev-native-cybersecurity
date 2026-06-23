import Link from "@docusaurus/Link";
import Layout from "@theme/Layout";

export default function Home() {
  return (
    <Layout title="SecureScan Learn" description="Step-by-step cybersecurity startup + SecureScan course">
      <main className="container margin-vert--lg">
        <h1>SecureScan Learn</h1>
        <p>
          Step-by-step course for building a cybersecurity consultancy and the SecureScan SaaS product.
        </p>
        <ul>
          <li>
            <Link to="/docs/intro/welcome">Start the course</Link>
          </li>
          <li>
            <Link to="/docs/intro/day-0-two-hours">Day 0: your first 2 hours</Link>
          </li>
          <li>
            <Link to="/docs/securescan/00-overview">Build SecureScan</Link>
          </li>
        </ul>
      </main>
    </Layout>
  );
}
