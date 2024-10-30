const link = document.createElement('link');
link.rel = 'stylesheet';
link.type = 'text/css';
link.href = 'style.css?t=' + new Date().getTime();
document.head.appendChild(link);