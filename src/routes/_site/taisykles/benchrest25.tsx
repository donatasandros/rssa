import { seoMeta } from "#/lib/seo"
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/_site/taisykles/benchrest25")({
  head: () =>
    seoMeta({
      title: "Benchrest 25 taisyklės",
      description:
        "Benchrest 25 varžybų taisyklės: kategorijos, ginklo reikalavimai ir šaudymo sąlygos.",
    }),
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <section className="flex-1 py-12 sm:py-16 md:py-32">
      <div className="container mx-auto px-8">
        <div className="typeset max-w-[42em]">
          <h1>Benchrest 25 taisyklės</h1>
          <ol>
            <li>Šios taisyklės skirtos TIK „BR25X“ varžyboms.</li>
            <li>
              Ginklams, kurių kinetinė energija didesnė kaip 7,5 J, reikalingas
              leidimas.
            </li>
            <li>
              Varžybose taikomos šios kategorijos:
              <ul>
                <li>PCP (PCP, MK tipo šautuvai)</li>
                <li>
                  RECOIL (Spyruoklinio tipo šautuvai, spyruoklinio tipo šautuvai
                  su atatrankos slopinimo sistema)
                </li>
                <li>22LR (mažo kalibro)</li>
              </ul>
            </li>
            <li>
              Ginklo galia, svoris:
              <ul>
                <li>
                  PCP, RECOIL kategorijose iki 27,12 J, svoris iki 6,803 kg (į
                  šį svorį įskaičiuojami visi šaudymui naudojami priedai, kurie
                  dedami ant ginklo, optikos).
                </li>
              </ul>
            </li>
            <li>
              Šaudomo sąlygos:
              <ul>
                <li>Šaudomi 3 taikiniai, vykdant stalų rotaciją.</li>
                <li>Taikiniui skirtas laikas – 20 min.</li>
                <li>
                  Šaudymui naudojami organizatorių stalai. Visą kitą įrangą
                  šaulys gali naudoti savo asmeninę.
                </li>
                <li>Greičio tikrinimui naudojama šaulio amunicija.</li>
                <li>
                  Šaudoma į pasaulinės „benchrest“ federacijos patvirtintus
                  taikinius.
                </li>
                <li>
                  Taškų skaičiavimui naudojamas 5,5 kalibro žymeklis arba
                  elektroninė skaičiavimo sistema. Skaičiavimas vykdomas pagal
                  pasaulio „benchrest“ federacijos patvirtintą vertinimo ir
                  skaičiavimo sistemą.
                </li>
              </ul>
            </li>
          </ol>
        </div>
      </div>
    </section>
  )
}
