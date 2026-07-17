function getParam(name) {
   return new URLSearchParams(window.location.search).get(name);
}
function validateForm(form) {
   const name = form.querySelector('[name="name"]');
   const course = form.querySelector('[name="course"]');
   const box = form.querySelector('.form-error');
   if (name.value.trim().length < 2) {
       box.textContent = 'Agent name must be at least 2 characters.';
       box.classList.add('active');
       return false;
   }
   if (course.value.trim().length < 2) {
       box.textContent = 'Course must be at least 2 characters.';
       box.classList.add('active');
       return false;
   }
   box.classList.remove('active');
   return true;
}
function loadRoster() {
   fetch(API_URL)
       .then(function (res) { return res.json(); })
       .then(function (students) {
           const body = document.getElementById('rosterBody');
           const count = document.getElementById('rosterCount');
           count.textContent = students.length + ' Agents';
           if (students.length === 0) {
               body.innerHTML = '<tr><td colspan="4" class="empty">No agents deployed yet</td></tr>';
               return;
           }
           let rows = '';
           students.reverse().forEach(function (s) {
               const paddedId = String(s.id).padStart(3, '0');
               rows += '<tr>' +
                   '<td><span class="id-tag">#' + paddedId + '</span></td>' +
                   '<td><span class="agent-name">' + escapeHtml(s.name) + '</span></td>' +
                   '<td>' + escapeHtml(s.course) + '</td>' +
                   '<td><div class="actions">' +
                       '<a class="chip chip-edit" href="edit.html?id=' + s.id + '">Edit</a>' +
                       '<button class="chip chip-del" data-id="' + s.id + '">Delete</button>' +
                   '</div></td>' +
               '</tr>';
           });
           body.innerHTML = rows;
           document.querySelectorAll('.chip-del').forEach(function (btn) {
               btn.addEventListener('click', function () {
                   if (confirm('Remove this agent?')) {
                       deleteStudent(btn.dataset.id);
                   }
               });
           });
       })
       .catch(function () {
           document.getElementById('rosterBody').innerHTML =
               '<tr><td colspan="4" class="empty">Failed to load roster</td></tr>';
       });
}
function escapeHtml(str) {
   const div = document.createElement('div');
   div.textContent = str;
   return div.innerHTML;
}
function deleteStudent(id) {
   fetch(API_URL, {
       method: 'POST',
       headers: { 'Content-Type': 'text/plain;charset=utf-8' },
       body: JSON.stringify({ action: 'delete', id: id })
   })
       .then(function (res) { return res.json(); })
       .then(function () { loadRoster(); });
}
document.getElementById('createForm').addEventListener('submit', function (e) {
   e.preventDefault();
   if (!validateForm(this)) return;
   const name = document.getElementById('name').value.trim();
   const course = document.getElementById('course').value.trim();
   fetch(API_URL, {
       method: 'POST',
       headers: { 'Content-Type': 'text/plain;charset=utf-8' },
       body: JSON.stringify({ action: 'create', name: name, course: course })
   })
       .then(function (res) { return res.json(); })
       .then(function () {
           document.getElementById('createForm').reset();
           loadRoster();
       });
});
loadRoster();