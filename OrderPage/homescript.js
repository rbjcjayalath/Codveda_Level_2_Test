// Button එක click කරාම අදාළ page එකට redirect වෙන function එක
function viewCollection(category) {
    if (category === 'dining') {
        window.location.href = 'dining.html';
    } else if (category === 'bedroom') {
        window.location.href = 'bedroom.html';
    } else if (category === 'living') {
        window.location.href = 'living.html';
    }
}