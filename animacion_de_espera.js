export function iniciar_animacion_de_espera(){    
    document.getElementById('loading-spinner').classList.remove('hidden');
    document.querySelector('.card').classList.add('hidden');
}

export function detener_animacion_de_espera(){    
    document.getElementById('loading-spinner').classList.add('hidden');
    document.querySelector('.card').classList.remove('hidden');
}