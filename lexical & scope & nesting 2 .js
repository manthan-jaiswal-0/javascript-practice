var x = 1;
function a() {
  var y = 2;

  function b() {
    var z = 3;
    console.log(x, y);
    console.log(z);
  }
  b();
}
a();
