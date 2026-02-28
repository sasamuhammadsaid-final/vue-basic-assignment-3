const app = Vue.createApp({
  data() {
    return {
      counter : 0,
      result: "Not There yet!",
    }
  },
  watch: {
    counter(value) {
     if(value > 37) this.result = "Too much!";
     setTimeout(() => {
      this.result = 'Not There yet!';
     }, 5000);
    }
  },
  methods: {
    add(num) {
      this.counter += num;
    },
  }
});
app.mount("#assignment");