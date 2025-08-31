<template>
  <v-col
    cols="0"
    md="7"
    class="d-none d-md-flex"
    :style="{
      backgroundImage: `url(${image})`,
      backgroundPosition: 'center',
      backgroundSize: 'cover',
      backgroundRepeat: 'no-repeat'
    }"
  />
</template>

<script>
export default {
  name: "BackgroundImage",
  props: {
    image: {
      type: String,
      default: "/src/assets/bganimation.svg", // 👈 default set kar diya
    },
  },
};
</script>
