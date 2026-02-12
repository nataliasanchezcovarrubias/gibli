const app = Vue.createApp({
    data(){
        return{
            peliculas:[],
            buscar:'',
            peliculaSeleccionada:{}
        }
    },
    mounted(){
        axios.get("https://ghibliapi.vercel.app/films").then(res=>{this.peliculas = res.data})
    },
    computed:{
        peliculasFiltradas(){
            let valores = this.peliculas.filter(
             pelicula => pelicula.title.toLowerCase().includes(this.buscar.toLowerCase())
            )
            return valores
        },
        horasDuracion(){
        if(!this.peliculaSeleccionada.running_time) return 0
        let minutos = parseInt(this.peliculaSeleccionada.running_time)
        return (minutos / 60).toFixed(1)
    }
    },
    methods:{
        seleccionarPelicula(pelicula){
            this.peliculaSeleccionada = pelicula
        }
    }
})
app.mount("#app")
