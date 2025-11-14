document.addEventListener('DOMContentLoaded', function() {
    // Impact Chart (Section 1)
    const ctx = document.getElementById('impactoChart').getContext('2d');
    
    // <<<<<< THESE ARE THE LINES YOU MUST ADJUST >>>>
    const totalBloqueado = 39.870; 
    const retrabajoRealizado = 20.050;
    const retrabajoNoAceptado = 2.160;
    const returnMNSP = 6.460;
    const pendienteBloqueado = 11.200;

    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: [
                // Label with exact value and emoji for executive clarity
                '✅ Rework Completed (' + retrabajoRealizado.toFixed(2) + ' t)', 
                '⛔ Rework NOT Accepted (' + retrabajoNoAceptado.toFixed(2) + ' t)', 
                '🔄 Return MNSP (' + returnMNSP.toFixed(2) + ' t)', 
                '⏳ Pending / Blocked (' + pendienteBloqueado.toFixed(2) + ' t)'
            ],
            datasets: [{
                data: [retrabajoRealizado, retrabajoNoAceptado, returnMNSP, pendienteBloqueado],
                // Colors: Green (OK/Rework), Red (Not Accepted), Blue (Return), Orange (Pending/Blocked)
                backgroundColor: ['#008000', '#cc0000', '#004d99', '#ffaa00'], 
                hoverBackgroundColor: ['#006600', '#aa0000', '#003366', '#ff9900']
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                },
                title: {
                    display: true,
                    text: 'Total Blocked Material: ' + totalBloqueado.toFixed(2) + ' tons',
                    font: {
                        size: 16
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            let label = context.label || '';
                            let value = context.raw;
                            let percentage = ((value / totalBloqueado) * 100).toFixed(1);

                            // Clean label to show only the name
                            if (label) {
                                label = label.substring(0, label.indexOf('(')).trim() + ': '; 
                            }
                            // Format with 2 decimals and the 't' unit
                            label += value.toFixed(2) + ' t (' + percentage + '%)';
                            return label;
                        }
                    }
                }
            }
        }
    });
});
