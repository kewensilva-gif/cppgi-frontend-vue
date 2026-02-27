<template>
    <div v-if="slides">
        <Carrossel :slides="slides"/>
    </div>
    <div class="mx-2 md:mx-10">
        <article v-if="noticias" class="flex flex-col gap-8">
            <h2 class="font-bold h2-size">Notícias recentes</h2>
            <div class="grid lg:grid-cols-2 gap-8">
                <Noticia v-for="(noticia, index) in noticias" :key="index" :noticia="noticia"/>
            </div>
        </article>
    </div>
</template> 

<script setup>
import banner1 from "~/assets/imgs/banner1.png";
import banner2 from "~/assets/imgs/banner2.png";

const slides = [{img: banner1, href: "/"}, {img: banner2, href: "/"}];
const noticias = [
    {
        img: banner1,
        alt: "imagem que faz tal coisa",
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
        subtitle: "acilisi. Maecenas finibus nibh sit amet dictum faucibus. Mauris egestas pretium dui, id elementum nibh blandit sed. Nam dignissim, mi euismod maximus tincidunt, turpis erat luctus nisl, id egestas lorem nulla nec massa. Aenean et eleifend tellus, quis venenatis quam. Curabitur non molestie sapien. In ultricies ex in ma"
    },
    {
        img: banner2,
        alt: "imagem que faz tal coisa",
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent laoreet lobortis libero id congue",
        subtitle: "Ut vehicula, ipsum quis vulputate dapibus, orci enim condimentum mauris, iaculis commodo magna risus sed turpis. Aenean iaculis, est sit amet mattis dictum, dolor risus tempus turpis, id cursus justo felis sed nunc. Nulla facilisi. Maecenas finibus nibh sit amet dictum faucibus. Mauris egestas pretium dui, id elementum nibh blandit sed. Nam dignissim, mi euismod maximus ti"
    }
]
</script>