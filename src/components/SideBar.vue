<template>
  <!-- changes to be done -->
  <div class="sidebar">
    <v-app-bar-nav-icon @click.stop="drawer = !drawer"></v-app-bar-nav-icon>
    <v-navigation-drawer
      v-model="drawer"
      :location="$vuetify.display.mobile ? 'bottom' : undefined"
      permanent
    >
      <div class="background">
        <div class="d-flex justify-content-start">
          <div class="pt-5 ">
            <v-img width="255px" height="130px" src="@/assets/images/punctuality_8747047.png"></v-img>
          </div>
        </div>
        <div class="ml-5 pt-5">
          <v-list nav>
            <!-- dashboard -->
            <v-list-item
              active-class="active-color"
              prepend-icon="mdi-view-dashboard"
              title="Dashboard"
              value="Dashboard"
              @click="$router.push('/dashboard')"
            >
            </v-list-item>

            <!-- Employees Navigation-->
            <v-list-item
              active-class="active-color"
              prepend-icon="mdi-account-group"
              title="Employees"
              value="Employees"
              @click="$router.push('/Employees')"
            >
            </v-list-item>

            <!-- Reports Navigation-->
            <v-list-item
              active-class="active-color"
              prepend-icon="mdi-file-chart"
              title="Reports"
              value="Reports"
              @click="$router.push('/reports')"
            >
            </v-list-item>
          </v-list>
        </div>
      </div>
    </v-navigation-drawer>
  </div>
</template>

<script>
export default {
  data() {
    return {
      drawer: true,
    };
  },
  // --- Logout function ---
  // methods: {
  //   /**
  //    *
  //    *
  //    */
  //   logout() {
  //
  //     localStorage.removeItem('authToken');
  //     localStorage.removeItem('userPermissions');
  //     localStorage.removeItem('userData');
  //
  //
  //     this.$router.push('/');
  //   }
  // }
};
</script>

<style lang="scss" scoped>
.active-color {
  background: linear-gradient(to bottom right, #C700FF, #00BFFF);
  color: #ffffff;
}
</style>
