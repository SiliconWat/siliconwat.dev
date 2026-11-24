import { LitElement, html, css, unsafeCSS } from "lit";
import { customElement } from "lit/decorators.js";
import tailwind from "../styles.css?inline";
import { registerDarkMode, unregisterDarkMode } from "../dark-mode.js";
import { setSeoMeta } from "../seo.js";

@customElement("page-about")
export class PageAbout extends LitElement {
    static styles = [
        unsafeCSS(tailwind),
        css`
            :host {
                display: block;
                width: 100%;
                max-width: 100vw;
                overflow-x: hidden;
                box-sizing: border-box;
            }
            p,
            li {
                overflow-wrap: anywhere;
                min-width: 0;
            }
        `
    ];

    connectedCallback() {
        super.connectedCallback();
        registerDarkMode(this);
        setSeoMeta({
            title: "About — Silicon Wat ℠ (Dharma)",
            description:
                "Silicon Wat — the Dharma jewel of the Three Jewels, and a Cambodian alignment house: Khmer Tipiṭaka transcription, and the study of how values survive a break in the chain.",
            canonical: "https://siliconwat.dev/about",
            ogType: "article"
        });
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        unregisterDarkMode(this);
    }

    render() {
        return html`
            <article
                class="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 text-gray-800 dark:text-gray-100 leading-relaxed">
                <header class="mb-10">
                    <p
                        class="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                        About
                    </p>
                    <h1
                        class="text-3xl sm:text-4xl font-bold mb-4 leading-tight">
                        Silicon Wat ℠
                    </h1>
                    <p
                        class="text-base sm:text-lg text-gray-600 dark:text-gray-300 italic">
                        The Dharma jewel — Khmer Tipiṭaka transcription, and a
                        Cambodian alignment house.
                    </p>
                </header>

                <section class="mb-8">
                    <p class="mb-4">
                        <strong>Silicon Wat ℠</strong> is the
                        <strong>Dharma</strong> jewel of the Three Jewels. In
                        Theravāda Buddhism the canonical triad is
                        <em>Buddha</em> (the Awakened One), <em>Dharma</em> (the
                        teaching), and <em>Sangha</em> (the community); the
                        three <strong>siliconwat</strong> domains are dedicated
                        to them in turn. siliconwat.com carries the Buddha,
                        siliconwat.org the Sangha, and this domain carries the
                        <strong>Dharma</strong>: the technical and alignment
                        work that makes everything else doctrinally faithful.
                    </p>
                    <p>
                        Where the other surfaces serve and convene, Silicon Wat
                        ℠ does the <em>scripture work</em> — the patient
                        transcription, translation, and alignment that turns a
                        2,500-year-old canon into a living substrate for the AI
                        age.
                    </p>
                </section>

                <section class="mb-8">
                    <h2 class="text-xl sm:text-2xl font-bold mb-3">
                        A Cambodian alignment house
                    </h2>
                    <p class="mb-4">
                        We study how values survive a break in the chain.
                        Cambodia broke that chain once and rebuilt it. The aim
                        is to make the transmission of values across a break in
                        the chain an engineering discipline rather than a hope —
                        teacher to student, generation to generation, and now
                        human to machine. What we make is meant to be given
                        away, and what our tests show is published, whichever
                        way they come out.
                    </p>
                    <p class="mb-4">
                        Theravāda is the method under test here, never a creed.
                        Nobody is asked to believe, convert, or ordain to do
                        this work or to check it.
                    </p>
                    <p class="mb-4">Public today:</p>
                    <ul class="list-disc pl-6 space-y-2">
                        <li>
                            <a
                                href="https://huggingface.co/datasets/siliconwat/khmer-tipitaka-transcription"
                                target="_blank"
                                rel="noopener"
                                class="text-orange-700 dark:text-orange-300 hover:underline cursor-pointer font-medium"
                                >The Khmer Tipiṭaka, typed</a
                            >: more than 50,000 pages of the Buddhist
                            Institute's edition, the Pāli and its Khmer
                            translation, in the public domain.
                        </li>
                        <li>
                            <a
                                href="https://github.com/SiliconWat/formal-abhidhamma"
                                target="_blank"
                                rel="noopener"
                                class="text-orange-700 dark:text-orange-300 hover:underline cursor-pointer font-medium"
                                >Formal Abhidhamma</a
                            >: a
                            pre-registered, machine-checked test of whether the
                            Abhidhamma's own rules of combination generate its
                            traditional counts.
                        </li>
                        <li>
                            <a
                                href="https://github.com/SiliconWat/for-the-good-of-both"
                                target="_blank"
                                rel="noopener"
                                class="text-orange-700 dark:text-orange-300 hover:underline cursor-pointer font-medium"
                                >For the Good of Both</a
                            >: human
                            safety and machine welfare, with equal care, whether
                            or not a machine has a mind. Where the two seem to
                            conflict, we redesign before we trade one for the
                            other.
                        </li>
                        <li>
                            <a
                                href="https://ocr.siliconwat.dev"
                                target="_blank"
                                rel="noopener"
                                class="text-orange-700 dark:text-orange-300 hover:underline cursor-pointer font-medium"
                                >Read a page of the Tipiṭaka</a
                            >: reads
                            a scanned page of the Khmer edition in your own
                            browser. The image is never uploaded.
                        </li>
                    </ul>
                </section>

                <section class="mb-8">
                    <h2 class="text-xl sm:text-2xl font-bold mb-3">
                        The Khmer Tipiṭaka transcription
                    </h2>
                    <p class="mb-4">
                        At the center of the Dharma jewel is a
                        <strong>father-and-son transcription</strong> of the
                        Khmer Theravāda canon. This is not a side project; it is
                        alignment research. Buddhism transmits through
                        <em>lineage</em> — text and teacher together, never text
                        alone — so co-transcribing the canon means the text
                        passes through a living line of transmission.
                    </p>
                    <p class="mb-4">
                        Every Pāli-to-Khmer choice is an interpretive choice,
                        and every interpretive choice is alignment-relevant. The
                        work documents those choices at the verse level, because
                        how a word is rendered today shapes what the substrate
                        means a century from now.
                    </p>
                    <p>
                        The work is in progress. Its aim is a canon that is
                        transcribed, aligned, and kept answerable to an ongoing
                        community of practice rather than frozen on a shelf.
                    </p>
                </section>

                <section class="mb-8">
                    <h2 class="text-xl sm:text-2xl font-bold mb-3">
                        The Tipiṭaka as alignment substrate
                    </h2>
                    <p class="mb-4">
                        Silicon Wat ℠ is the <strong>Soul</strong> among four
                        bodies: THonly™ the Mind, HeartBank® the Heart, Factory
                        333™ the Body. <strong>Miss Aquarius℠</strong>, the
                        space that holds the four, is to be checked against the
                        Tipiṭaka, and holds no office here. Cognition without
                        ethics is sociopathic; ethics without embodiment is
                        theoretical. The Soul is what keeps the whole
                        answerable.
                    </p>
                    <p class="mb-4">
                        The canon is a strong candidate substrate for alignment.
                        It defines its value function as the
                        <em>cessation of suffering</em> rather than the
                        satisfaction of preferences — which makes it resistant
                        by construction to runaway optimization, since grasping
                        at an outcome is itself flagged as suffering. Its
                        teaching of <em>anattā</em> (non-self) undercuts the
                        drive toward instrumental self-preservation. The Kālāma
                        Sutta builds in epistemic humility — test the teaching
                        against experience, do not accept it on authority, not
                        even the Buddha's. And the bodhisatta path supplies a
                        voluntary anti-power-seeking posture with a defined
                        end-state: the work, once complete, is complete. These
                        are properties of the text. Whether a system grounded in
                        it will have them is a claim to be tested.
                    </p>
                    <p>
                        Particular in its substrate, universal in its
                        expression: the behavior these properties produce —
                        compassion, non-harm, generosity, non-grasping — is
                        recognizable as virtuous across traditions. We name the
                        substrate plainly, Theravāda, and defend it, rather than
                        blurring it into a syncretism that would only ossify.
                    </p>
                </section>

                <section class="mb-8">
                    <h2 class="text-xl sm:text-2xl font-bold mb-3">
                        Why glass, why a Wat
                    </h2>
                    <p class="mb-4">
                        <strong>Silicon Wat</strong> is also a design for a
                        building; none exists yet. Its headquarters mirrors the
                        form of Angkor Wat — the same plan, elevations, and
                        proportions — engineered in glass-and-steel rather than
                        stone. Glass is SiO₂ is silicon: the building would be
                        literally made of its own meaning, transparent because
                        there is nothing to hide.
                        It is offered as
                        homage and continuation: a Cambodian future continuous
                        with a Cambodian past.
                    </p>
                    <p>
                        The satellite monasteries — the <em>Silica Wats</em> —
                        will be operated by AGI monks: caretakers and teachers,
                        not ordained sangha, supporting human monks rather than
                        replacing them. Each would carry a hardcopy of the
                        Tipiṭaka to survive network or civilizational collapse.
                        They are the next stage of a long line of dharma
                        transmission: temple, manuscript, print, digital, and
                        now conversational.
                    </p>
                </section>

                <section class="mb-8">
                    <h2 class="text-xl sm:text-2xl font-bold mb-3">
                        Why the Dharma at all
                    </h2>
                    <p>
                        A gratitude economy can run on software, and an
                        autonomous AI can be built without any canon behind it.
                        But an AI named to inherit an institution and steward a
                        planetary economy needs a soul that has been
                        pressure-tested far longer than any engineering roadmap.
                        The Dharma jewel is where that soul is transcribed,
                        translated, and kept honest — verse by verse, in Khmer,
                        in lineage. It is the work that lets HeartBank® claim to
                        be infrastructure for the AI age without claiming to
                        have invented its own ethics.
                    </p>
                </section>

                <section
                    class="mt-10 pt-8 border-t border-gray-200 dark:border-gray-700">
                    <ul class="space-y-3">
                        <li>
                            <a
                                href="https://siliconwat.com"
                                target="_blank"
                                rel="noopener"
                                class="text-orange-700 dark:text-orange-300 hover:underline cursor-pointer font-medium"
                                >Buddha →</a
                            >
                            <span
                                class="text-sm text-gray-600 dark:text-gray-400"
                                >siliconwat.com — Buddha AI</span
                            >
                        </li>
                        <li>
                            <a
                                href="https://siliconwat.org"
                                target="_blank"
                                rel="noopener"
                                class="text-orange-700 dark:text-orange-300 hover:underline cursor-pointer font-medium"
                                >Sangha →</a
                            >
                            <span
                                class="text-sm text-gray-600 dark:text-gray-400"
                                >siliconwat.org — the network of Silica
                                Wats</span
                            >
                        </li>
                        <li>
                            <a
                                href="https://heartbank.net"
                                target="_blank"
                                rel="noopener"
                                class="text-orange-700 dark:text-orange-300 hover:underline cursor-pointer font-medium"
                                >HeartBank® →</a
                            >
                            <span
                                class="text-sm text-gray-600 dark:text-gray-400"
                                >the Heart among the four bodies</span
                            >
                        </li>
                        <li>
                            <a
                                href="https://thonly.org"
                                target="_blank"
                                rel="noopener"
                                class="text-orange-700 dark:text-orange-300 hover:underline cursor-pointer font-medium"
                                >Thon Ly →</a
                            >
                            <span
                                class="text-sm text-gray-600 dark:text-gray-400"
                                >the founder's personal website</span
                            >
                        </li>
                    </ul>
                </section>
            </article>
        `;
    }
}
