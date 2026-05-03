import{createClient}from '@supabase/supabase-js'

const supabaseUrl = 'https://gthdzlpimcsgrgdcgrvc.supabase.co/rest/v1/'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd0aGR6bHBpbWNzZ3JnZGNncnZjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgzNTY1MzUsImV4cCI6MjA5MzkzMjUzNX0.ct3AQvVV4TWHJ5qodekY6psxaeXn79Nf7bHGRHvdirA'

const supabase = createClient(supabaseUrl, supabaseKey)

async function obtenerEstudiantes(){
    const {data, error}=await supabase
    .from('Estudiantes')
    .select('*')

    if(error){
        console.log('Error:',error)
    }else{
        console.log('Datos:',data)
    }
}

obtenerEstudiantes()