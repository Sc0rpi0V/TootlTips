<template>
    <div ref="div">
        Temps : {{ time }}

        <div>
            <h3>Affichage de votre taille d'écran</h3>
            Largeur: {{ size.width }}
            Hauteur: {{ size.height }}
        </div>
    </div>
</template>

<script setup >
    import { onMounted, onUnmounted, ref } from 'vue';

    const div = ref(null)
    const time = ref(0)
    const size = ref({width: 0, height: 0})

    let timer

    onMounted(() => {
        console.log(div.value)
        const rect = div.value.getBoundingClientRect()
        size.value = {width: rect.width, height: rect.height}
        timer = setInterval(() => {
            console.log('increment')
            time.value++
        }, 1_000)
    })

    onUnmounted(() => {
        clearInterval(timer)
    })
</script>