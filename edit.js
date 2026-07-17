function getParam(name) {
   return new URLSearchParams(window.location.search).get(name);
}
const editingId = getParam('id');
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
if (!editingId) {
   window.location.href = 'index.html';
} else {
   fetch(API_URL + '?id=' + editingId)
       .then(function (res) { return res.json(); })
       .then(function (student) {
           if (student.error) {
               window.location.href = 'index.html';
               return;
           }
           document.getElementById('editId').value = student.id;
           document.getElementById('editName').value = student.name;
           document.getElementById('editCourse').value = student.course;
           document.getElementById('editSubtitle').textContent =
               'Update operative data — ID #' + String(student.id).padStart(3, '0');
       });
}
document.getElementById('editForm').addEventListener('submit', function (e) {
   e.preventDefault();
   if (!validateForm(this)) return;
   const id = document.getElementById('editId').value;
   const name = document.getElementById('editName').value.trim();
   const course = document.getElementById('editCourse').value.trim();
   fetch(API_URL, {
       method: 'POST',
       headers: { 'Content-Type': 'text/plain;charset=utf-8' },
       body: JSON.stringify({ action: 'update', id: id, name: name, course: course })
   })
       .then(function (res) { return res.json(); })
       .then(function () {
           window.location.href = 'index.html';
       });
});