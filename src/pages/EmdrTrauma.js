import React from 'react';
import imageTrauma from "../assets/images/fillemalheureusesursofa.jpg";
import ScrollToTopOnMount from "../components/ScrollToTopOnMount";
import PageHero from "../components/PageHero";

const EmdrTrauma = () => {
    return (
        <div className="flex flex-col pt-[90px] lg:pt-[125px]">
            <ScrollToTopOnMount />

            <PageHero image={imageTrauma} alt="femme qui se prend la tête entre les mains assise sur un canapé">Faut-il revivre son trauma pour s’en débarrasser ?</PageHero>

            <div className="container mx-auto max-w-6xl flex font-classic mt-4">
                <div className="w-full px-4 flex flex-col">
                    <h2 className="titre-section mt-12 mb-5">
                        Pourquoi parler ne suffit pas à guérir d’un traumatisme ?
                    </h2>
                    <p className="pb-3">
                        Parler de ce qu’il y a de plus difficile en soi n’est pas suffisant pour se sentir mieux. D’une
                        part les patients ne trouvent pas toujours « les mots pour le dire ». La porte d’entrée vers un
                        trauma n’est pas forcément dicible. <br/>
                        Il peut s’agir d’une image, d’une émotion, d’une
                        sensation…De plus il s’agit de ne pas oublier la composante neurobiologique du trauma. D’autre
                        part raconter son trauma peut avoir pour fonction d’aggraver les choses : en parlant de
                        l’évènement traumatique la personne va être « activée » par tout un tas d’éléments
                        négatifs. <br/>
                        Comme replongé au présent dans l’horreur du passé. Heureusement avec l’EMDR comme nous l’avons
                        vu nous disposons d’un outil puissant capable de retraiter les informations.
                    </p>
                    <h2 className="titre-section mt-12 mb-5">
                        Peut-on faire de l’EMDR si on a oublié ce qui s’est passé ?
                    </h2>
                    <p className="pb-3">
                        Il n’y a pas besoin de « revivre » l’événement traumatique. Nous partons du moment présent. Et
                        il n’est pas suffisant de lui donner du sens pour guérir (ex : les victimes de viol savent bien
                        consciemment qu’elles ne sont pas responsables et pourtant…). <br/>
                        Ce n’est pas une technique fatigante qui demande un effort ou une recherche. Il est cependant
                        nécessaire d’évoquer les images, les souvenirs du traumatisme, sans pour autant s’attarder
                        dessus.
                    </p>
                    <p className="encadre my-4">
                        Après la séance, le souvenir ne sera pas complètement oublié ; il sera vécu différemment, avec
                        du détachement, comme lorsqu’on fait un mauvais rêve. <br/>
                        Quand on se réveille, on réalise malgré le malaise ressenti que « ce n’était qu’un cauchemar »
                        et le souvenir s’estompe laissant la vie
                        reprendre son cours.
                        Le souvenir de l’évènement ne surgit plus et ne vient plus « attaquer » les pensées.
                        Le corps peut alors commencer à se détendre.
                    </p>
                    <p className="pt-5 pb-3">
                        Personne n'a envie d'aller dans ses douleurs, c’est normal. Les patients doivent bien comprendre que :
                    </p>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 my-4 text-center">
                        <div className="carte !p-5 flex flex-col justify-center">
                            <p className="font-semibold text-bleu">Ils ne sont pas seuls</p>
                            <p className="italic text-gray-600">Je suis là auprès d’eux</p>
                        </div>
                        <div className="carte !p-5 flex flex-col justify-center">
                            <p className="font-semibold text-bleu">Nous sommes dans le présent</p>
                            <p className="italic text-gray-600">Le pire est passé</p>
                        </div>
                        <div className="carte !p-5 flex flex-col justify-center">
                            <p className="font-semibold text-bleu">On n'est pas "maso"</p>
                            <p className="italic text-gray-600">Si l’EMDR
                                fait revivre les choses, surtout, il les retraite et après c’est fini.</p>
                        </div>
                        <div className="carte !p-5 flex flex-col justify-center">
                            <p className="font-semibold text-bleu">L’EMDR n’est pas une thérapie violente</p>
                            <p className="italic text-gray-600">...mais une thérapie qui fait du bien.</p>
                        </div>
                    </div>
                    <p className="pb-3">
                        Je me souviens avoir utiliser l’humour avec une patiente qui ne « voulait pas y aller ». « J’ai
                        trop peur » me disait-elle. Je lui répondis : « chère madame, ça fait 10 ans que vous vivez avec
                        ça alors on va lui dire tchao bye-bye à votre trauma. C’est bien ce que vous voulez ? Guérir ? »
                    </p>
                    <p className="pb-3">
                        De plus, nous disposons de tous un tas d’outils pour ne pas affronter la scène traumatique de
                        façon globale, ce qui pourrait faire trop peur. Nous pouvons travailler sur des
                        micros-cibles. <br/>
                        Ca fait moins peur.
                    </p>
                    <p className="my-4 bg-vert text-white text-center rounded-[10px] p-5 font-title text-lg lg:text-xl">
                        Vous ne serez pas seul à revivre vos traumatismes. <br/> <span className="font-semibold">Je serai là et nous ferons alliance.</span>
                    </p>
                </div>
            </div>

        </div>
    );
};

export default EmdrTrauma;