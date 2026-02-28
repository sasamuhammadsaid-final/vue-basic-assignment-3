const app = Vue.createApp({
  data() {
    return {
      counter: 0,
    }
  },
  watch: {
    result() {
      console.log("watching execution..");
      const that = this;
      setTimeout(function() {
        that.counter = 0;
      }, 5000);
    }
  },
  computed: {
    result() {
      let hasil = 'Not There Yet!';
      if (this.counter == 37) hasil = 37;
      if (this.counter > 37) hasil = 'Too Much!';
      return hasil;
    }
  },
  methods: {
    add(num) {
      this.counter += num;
    },
  }
});
app.mount("#assignment");