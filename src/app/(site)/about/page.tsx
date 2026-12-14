import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { GUIDES } from "@/content/guides";
import { CALCULATORS } from "@/lib/calculators/registry";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "Who builds TrueSquare, how our calculators are made and tested, and how the site is funded.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <LegalPage title="About TrueSquare" path="/about">
      <p>
        {SITE.name} is a free collection of home improvement and construction calculators for people planning real projects — homeowners, DIYers and anyone who wants to check a quote. We
        currently publish {CALCULATORS.length} calculators covering concrete, landscaping, flooring and tile, roofing and carpentry.
      </p>

      <h2>How we build calculators</h2>
      <ul>
        <li>
          <strong>Documented formulas.</strong> Every calculator page shows the exact formula, a worked example and the assumptions behind it.
        </li>
        <li>
          <strong>Tested code.</strong> Calculation logic is separated from the interface and covered by automated tests, including unit conversions, rounding and invalid inputs.
        </li>
        <li>
          <strong>Exact unit conversions.</strong> Imperial–metric conversions use the exact definitions published by NIST (1 in = 25.4 mm, 1 lb = 0.45359237 kg).
        </li>
        <li>
          <strong>No invented product data.</strong> Where a result depends on a product — bag yield, density, coverage per box — you can enter the value from your product, and any typical value
          we use is labelled as such.
        </li>
        <li>
          <strong>Estimates, not engineering.</strong> We calculate quantities. We do not size structures or replace professional advice or local building codes.
        </li>
      </ul>

      <h2>What you will find here</h2>
      <p>
        Alongside the calculators we publish {GUIDES.length} in-depth <Link href="/guides">guides</Link> on the questions people ask before a project: how thick a slab should be, whether to
        buy bagged concrete or ready-mix, how much extra tile or flooring to order, how roof pitch changes roof area, and how to measure an awkward space. Each guide links to the calculators that
        do the arithmetic, and each calculator links back to the guide that explains it. We also offer free, downloadable <Link href="/resources">project templates</Link> (CSV spreadsheets).
      </p>

      <h2>Editorial standards</h2>
      <ul>
        <li>
          <strong>Worked examples you can reproduce.</strong> Every number in a guide or calculator example can be reproduced by entering the same values in the linked calculator.
        </li>
        <li>
          <strong>Sources, not hearsay.</strong> Unit conversions follow NIST; material guidance points to manufacturers, trade bodies and public agencies such as the Portland Cement
          Association, the Tile Council of North America, the Royal Horticultural Society and the USDA Forest Products Laboratory. Sources are listed at the end of every page.
        </li>
        <li>
          <strong>Typical values are labelled.</strong> Rules of thumb — waste percentages, densities, bag yields — are described as typical and can be replaced with the figure for your
          product.
        </li>
        <li>
          <strong>Safety and codes come first.</strong> Where a result touches structure or safety, the page says so and points to local building codes or a qualified professional.
        </li>
        <li>
          <strong>Dated and maintained.</strong> Each guide shows when it was published and last updated. Corrections sent by readers are checked and, when they are right, fixed
          promptly, with the update date changed to match.
        </li>
      </ul>

      <h2>Who is behind the site</h2>
      <p>
        {SITE.name} is an independent project operated by {SITE.operator.name}, an individual based in {SITE.operator.location}. We do not claim professional engineering or trade
        credentials. Instead, every formula is documented, sourced and tested so you can check the work yourself.
      </p>

      <h2>How the site is funded</h2>
      <p>
        The calculators are free. The site is supported by advertising served through Google AdSense, shown in clearly separated spaces and never inside a calculator, and may in future
        include affiliate links and optional paid templates. Commercial relationships will never change how a calculator works or what it recommends. See our{" "}
        <Link href="/affiliate-disclosure">affiliate disclosure</Link> and <Link href="/privacy-policy">privacy policy</Link>.
      </p>

      <h2>Found a mistake?</h2>
      <p>
        Accuracy matters more to us than anything else. If you think a result, formula or explanation is wrong, please <Link href="/contact">contact us</Link> with the calculator name and the values
        you entered.
      </p>
    </LegalPage>
  );
}
