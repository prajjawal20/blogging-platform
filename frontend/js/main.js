fetch('http://localhost:5000/api/posts')
  .then(res => res.json())
  .then(posts => {
    const container = document.getElementById('posts');
    posts.forEach(post => {
      const div = document.createElement('div');
      div.className = 'post';
      div.innerHTML = `<h2>${post.title}</h2><p>${post.content}</p><small>by ${post.author}</small>`;
      container.appendChild(div);
    });
  });
