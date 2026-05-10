<script setup>
import { RouterLink, RouterView } from 'vue-router'
import './styles/App.css'
</script>

<template>
  <header class="navbar">
    <RouterLink to="/" class="navbar-brand">Події</RouterLink>
    <nav class="navbar-nav">
      <RouterLink to="/" class="nav-link">Усі події</RouterLink>
    </nav>
  </header>

  <main class="main">
    <KeepAlive>
      <RouterView :key="$route.fullPath" />
    </KeepAlive>
  </main>
</template>
