<template>
  <aside class="sidebar">
    <div class="brand">popules.</div>

    <nav class="menu">
      <a class="menu-item" href="#">Explore</a>
      <a class="menu-item" href="#">Following</a>
      <a class="menu-item" href="#">Messages</a>
      <a class="menu-item" href="#">Profile</a>
      <a class="menu-item" href="#">Business</a>
    </nav>

    <div class="login-wrap">
      <button class="login-btn">Login</button>
    </div>
  </aside>
</template>

<style>
.sidebar {
  width: 260px;
  padding: 20px;
  border-right: 1px;
  height: 100vh;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: space-between; /*pushes the menu to the top and login button to the bottom of the sidebar.*/
}
.brand {
  font-size: 45px;
  font-weight: 700;
}
.menu {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.menu-item {
  color: black;
  font-weight: 700;
}
.login-wrap { margin-top: 12px; }
.login-btn {
  background: black;
  color: white;
  padding: 8px 12px;
  border-radius: 6px;
}
</style>
