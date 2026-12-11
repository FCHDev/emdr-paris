import React, {useState} from 'react';
import smartphone from "../assets/svg/smartphone.svg";
import ScrollToTopOnMount from "../components/ScrollToTopOnMount";

// Formulaire géré par Netlify Forms.
// Le squelette statique public/__forms.html doit contenir exactement les mêmes champs.
const FORM_NAME = "contact";

const initialState = {
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    message: '',
    consentement: false,
};

const inputClass = "block p-3 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 shadow-sm focus:ring-2 focus:ring-vert focus:border-vert font-classic";
const labelClass = "block mb-2 text-base font-bold font-classic text-gray-900";

const Contact = () => {
    const [form, setForm] = useState(initialState);
    // idle | sending | success | error
    const [status, setStatus] = useState("idle");

    const handleChange = (e) => {
        const {name, type, checked, value} = e.target;
        setForm({...form, [name]: type === "checkbox" ? checked : value});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("sending");
        try {
            const response = await fetch("/__forms.html", {
                method: "POST",
                headers: {"Content-Type": "application/x-www-form-urlencoded"},
                body: new URLSearchParams(new FormData(e.target)).toString(),
            });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            setForm(initialState);
            setStatus("success");
        } catch (error) {
            setStatus("error");
        }
    };

    return (
        <div
            className="min-h-[80vh] flex flex-col justify-center items-center mx-auto mt-[10vh] sm:mb-[4vh] md:pt-5 animate-appear">
            <ScrollToTopOnMount/>
            <section className="container rounded-xl md:px-16">
                <div className="py-8 px-4 mx-auto max-w-screen-md">
                    <h1 className="text-center pt-10 pb-5 text-3xl text-bleu font-title font-semibold">
                        Contact
                    </h1>
                    {/*TEXTE INTRO CONTACT*/}
                    <p className="font-light text-center text-gray-500 font-classic sm:text-lg mb-8 lg:mb-16">
                        La prise de RDV par email vous permet, si vous le souhaitez, d’exposer le contexte de votre
                        demande de consultation. Merci de bien indiquer vos coordonnées téléphoniques.
                        En effet, il est important pour moi de pouvoir échanger de vive voix avec vous afin de
                        fixer un premier RDV. <br/> <br/>
                        C’est pourquoi je vous invite à me joindre prioritairement <span className="font-semibold">par téléphone.</span>
                        <br/>
                        Je ne réponds pas au téléphone pendant mes consultations. <br/>
                        Laissez-moi un message vocal et je vous rappellerai au plus vite.
                    </p>

                    {/*BOUTON TELEPHONE*/}
                    <a href="tel:+33633544582"
                       className="flex w-fit items-center justify-center mx-auto bg-orange text-white font-classic font-bold px-5 py-2 rounded-2xl transition ease-in-out lg:hover:-translate-y-1 lg:hover:scale-105 duration-300 mt-5 mb-8 lg:mb-16">
                        <img src={smartphone} alt=""/>
                        <span className="ml-2 md:block">06 33 54 45 82</span>
                    </a>

                    {status === "success" ? (
                        <div role="status" className="rounded-xl bg-vertflashPale border border-vertflash p-6 text-center font-classic">
                            <p className="text-lg font-semibold text-vert pb-2">Votre message a bien été envoyé.</p>
                            <p className="text-gray-700">Je reviens vers vous très rapidement.</p>
                            <button type="button" className="mt-4 underline text-vert" onClick={() => setStatus("idle")}>
                                Envoyer un autre message
                            </button>
                        </div>
                    ) : (
                        /*FORMULAIRE*/
                        <form
                            name={FORM_NAME}
                            method="POST"
                            data-netlify="true"
                            netlify-honeypot="bot-field"
                            onSubmit={handleSubmit}
                            className="space-y-8"
                        >
                            <input type="hidden" name="form-name" value={FORM_NAME}/>
                            <input type="hidden" name="subject" value="Nouveau message depuis le site EMDR Paris"/>
                            {/*Champ piège anti-spam, invisible pour les humains*/}
                            <p className="hidden">
                                <label>Ne pas remplir : <input name="bot-field" tabIndex="-1" autoComplete="off"/></label>
                            </p>

                            <div className="grid gap-8 sm:grid-cols-2">
                                {/*NOM*/}
                                <div>
                                    <label htmlFor="nom" className={labelClass}>Nom*</label>
                                    <input type="text" id="nom" name="nom" required autoComplete="family-name"
                                           className={inputClass} placeholder="Ex. : Dupond"
                                           onChange={handleChange} value={form.nom}/>
                                </div>

                                {/*PRENOM*/}
                                <div>
                                    <label htmlFor="prenom" className={labelClass}>Prénom</label>
                                    <input type="text" id="prenom" name="prenom" autoComplete="given-name"
                                           className={inputClass} placeholder="Ex. : Jean"
                                           onChange={handleChange} value={form.prenom}/>
                                </div>
                            </div>

                            {/*EMAIL*/}
                            <div>
                                <label htmlFor="email" className={labelClass}>Email*</label>
                                <input type="email" id="email" name="email" required autoComplete="email"
                                       className={inputClass} placeholder="jean.dupond@gmail.com"
                                       onChange={handleChange} value={form.email}/>
                            </div>

                            {/*TÉL*/}
                            <div>
                                <label htmlFor="telephone" className={labelClass}>Téléphone*</label>
                                <input type="tel" id="telephone" name="telephone" required autoComplete="tel"
                                       className={inputClass} placeholder="Ex. : 06 12 34 56 78"
                                       onChange={handleChange} value={form.telephone}/>
                            </div>

                            {/*MESSAGE*/}
                            <div>
                                <label htmlFor="message" className={labelClass}>Message*</label>
                                <textarea id="message" name="message" rows="6" required
                                          className={inputClass} placeholder="Votre message"
                                          onChange={handleChange} value={form.message}></textarea>
                            </div>

                            {/*CONSENTEMENT RGPD*/}
                            <div className="flex items-start gap-3 font-classic text-sm text-gray-700">
                                <input type="checkbox" id="consentement" name="consentement" value="oui" required
                                       className="mt-1 h-4 w-4 accent-vert"
                                       onChange={handleChange} checked={form.consentement}/>
                                <label htmlFor="consentement">
                                    J’accepte que les informations saisies soient utilisées uniquement pour me
                                    recontacter au sujet de ma demande de consultation.*
                                </label>
                            </div>

                            <button type="submit" disabled={status === "sending"}
                                    className="py-3 px-5 text-base font-medium text-center text-white rounded-lg bg-vert sm:w-fit hover:bg-bleu focus:ring-4 focus:outline-none focus:ring-vertflash font-classic disabled:opacity-60">
                                {status === "sending" ? "Envoi en cours…" : "Envoyer"}
                            </button>

                            {status === "error" && (
                                <p role="alert" className="text-red-700 font-classic">
                                    Le message n’a pas pu être envoyé. Merci de réessayer ou de m’appeler
                                    au <a className="font-semibold underline" href="tel:+33633544582">06 33 54 45 82</a>.
                                </p>
                            )}

                            <p className="text-xs font-classic text-gray-500">
                                * Champs obligatoires. Vos données sont transmises uniquement à Étienne Duménil,
                                ne sont jamais revendues et ne sont conservées que le temps nécessaire au traitement de votre
                                demande. Vous pouvez demander leur suppression à tout moment (voir les mentions légales).
                            </p>
                        </form>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Contact;
