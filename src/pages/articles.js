import AnimatedText from "@/components/AnimatedText";
import { motion, useMotionValue } from "framer-motion";
import Head from "next/head";
import Image from "next/image";
import blog1 from "../../public/images/articles/pagination component in reactjs.jpg";
import blog2 from "../../public/images/articles/create loading screen in react js.jpg";
import blog3 from "../../public/images/articles/form validation in reactjs using custom react hook.png";
import blog4 from "../../public/images/articles/smooth scrolling in reactjs.png";
import blog5 from "../../public/images/articles/create modal component in react using react portals.png";
import blog6 from "../../public/images/articles/todo list app built using react redux and framer motion.png";
import blog7 from "../../public/images/articles/What is Redux with easy explanation.png";
import blog8 from "../../public/images/articles/What is higher order component in React.jpg";

import Layout from "@/components/Layout";
import Link from "next/link";
import { useRef } from "react";
import TransitionEffect from "@/components/TransitionEffect";

const FramerImage = motion(Image);

const MovingImg = ({ title, img, link }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const imgRef = useRef(null);

  function handleMouse(event) {
    imgRef.current.style.display = "inline-block";
    x.set(event.pageX);
    y.set(-10);
  }

  function handleMouseLeave(event) {
    imgRef.current.style.display = "none";
    x.set(0);
    y.set(0);
  }
  return (
    <>
      <Link
        href={link}
        target={"_blank"}
        className="relative"
        onMouseMove={handleMouse}
        onMouseLeave={handleMouseLeave}
      >
        <h2 className="capitalize text-xl font-semibold hover:underline dark:text-light md:text-lg xs:text-base">
          {title}
        </h2>
        <FramerImage
          src={img}
          ref={imgRef}
          alt={title}
          className="w-96 h-auto z-10 hidden absolute rounded-lg md:!hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1, transition: { duration: 0.2 } }}
          style={{
            x: x,
            y: y,
          }}
          sizes="(max-width: 768px) 60vw,
              (max-width: 1200px) 40vw,
              33vw"
        />
      </Link>
    </>
  );
};

const Article = ({ img, title, date, link }) => {
  return (
    <motion.li
      initial={{ y: 200 }}
      whileInView={{ y: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
      viewport={{ once: true }}
      className="relative w-full p-4 py-6 my-2 rounded-xl flex sm:flex-col items-center justify-between 
      bg-light text-dark first:mt-0 border border-solid border-dark
      border-r-4 border-b-4 dark:bg-dark dark:border-light
      "
    >
      <MovingImg img={img} title={title} link={link} />
      <span className="text-primary font-semibold dark:text-primaryDark min-w-max pl-4 sm:self-start 
      sm:pl-0 xs:text-sm">
        {date}
      </span>
    </motion.li>
  );
};

const FeaturedArticle = ({ img, title, time, summary, link }) => {
  return (
    <li className="relative w-full p-4 col-span-1 bg-light border border-dark border-solid rounded-2xl 
    dark:bg-dark dark:border-light">
      <div
        className="absolute  top-0 -right-3 w-[102%] h-[103%] rounded-[2rem]  rounded-br-3xl bg-dark 
        -z-10  "
      />
      <Link
        href={link}
        target={"_blank"}
        className="inline-block rounded-lg overflow-hidden w-full"
      >
        <FramerImage
          src={img}
          alt={title}
          className="w-full h-auto"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
          sizes="100vw"
          priority
        />
      </Link>

      <Link href={link} target={"_blank"}>
        <h2 className="capitalize text-2xl font-bold my-2 mt-4 hover:underline xs:text-lg">
          {title}
        </h2>
      </Link>
      <p className="text-sm  mb-2">{summary}</p>
      <span className="text-primary font-semibold dark:text-primaryDark">
        {time}
      </span>
    </li>
  );
};

export default function Articles() {
  return (
    <>
      <Head>
        <title>Simple Portfolio Built with Nextjs | Articles Page</title>
        <meta name="description" content="Browse through CodeBucks's collection of software engineering articles and 
        tutorials on Next.js, React.js, web development, and more. 
        Gain valuable insights and stay up-to-date with SEO tips for building a developer portfolio." />
      </Head>
      <TransitionEffect />
      <main
        className={`w-full mb-16 flex flex-col items-center justify-center dark:text-light overflow-hidden`}
      >
        <Layout className="pt-16">
          <AnimatedText
            text="Palavras podem mudar o mundo!"
            className="!text-8xl !leading-tight mb-16 lg:!text-7xl sm:!text-6xl xs:!text-4xl sm:mb-8"
          />

          <ul className="grid grid-cols-2 gap-16 lg:gap-8 md:grid-cols-1 md:gap-y-16">
            <FeaturedArticle
              img={blog1}
              title="CRUD com NestJS usando Postgres"
              time="13 min read"
              summary="O NestJS é um framework back-end baseado no popular framework front-end Angular como sua inspiração,
              o seu uso é na linguagem Typescript. E como no Angular traz um CLI para construção de modules, controllers, services, guards,
              e muito mais, nos poupando de escrever aquelas linhas de códigos repetitivas."
              link="https://medium.com/@estevamsouzalaureth/crud-com-nestjs-usando-postgres-com-docker-10c5c0149e5e"
            />

            <FeaturedArticle
              img={blog2}
              title="🚀Implementando uma rest-api com NestJS⚡ usando o prisma na sua mais recente versão, a versão 4 ⚠️"
              time="16 min read"
              summary="Neste post, vamos aprender a construir uma API NestJS Prisma REST do zero. Ao contrário de muitos outros posts sobre o tema,
              vamos começar com o básico do Prisma e também suas vantagens. Assim que cobrirmos o essencial, montaremos nosso projeto de forma passo a passo.
              Isso nos ajudará a construir um tutorial abrangente do NestJS Prisma que pode ajudá-lo a começar com o Prisma ORM em seus próprios projetos com facilidade."
              link="https://medium.com/@estevamsouzalaureth/implementando-uma-rest-api-com-nestjs-usando-o-prisma-na-sua-mais-recente-vers%C3%A3o-a-vers%C3%A3o-4-%EF%B8%8F-72d3d04bfa51"
            />
          </ul>

          <h2 className="font-bold text-4xl w-full text-center mt-32 my-16">
            Mais Artigos
          </h2>

          <ul className="flex flex-col items-center relative">
            <Article
              title="DevNews Weekly #003: O Deno irá substituir o node no backend?"
              img={blog3}
              date="Abril 15, 2023"
              link="https://www.linkedin.com/pulse/devnews-weekly-003-o-deno-ir%25C3%25A1-substituir-node-backend/?trackingId=SgFBwxAfSbKI7%2F7SXvuuFg%3D%3D"
            />
            <Article
              title="DevNews Weekly #002: Compreendendo a Notação Big O e sua Aplicação na Otimização de Soluções Computacionais"
              img={blog4}
              date="Abril 08, 2023"
              link="https://www.linkedin.com/pulse/devnews-weekly-001-compreendendo-nota%25C3%25A7%25C3%25A3o-big-o-e-sua/?trackingId=EbhVUAH2TKaMrvCMB1MrcQ%3D%3D"
            />
            <Article
              title="DevNews Weekly #001: Desenvolvendo um chatbot com NestJS no backend"
              img={blog5}
              date="Abril 01, 2023"
              link="https://www.linkedin.com/pulse/desenvolvendo-um-chatbot-com-nestjs-backend-%25E1%25B5%2588%25E1%25B5%2589%25E1%25B5%259B-/?trackingId=%2Fdb96%2BsUSCqzrRv%2Fwi30zg%3D%3D"
            />
          </ul>
        </Layout>
      </main>
    </>
  );
}
