var ol = document.getElementById("ol");
var newLi1 = document.createElement("li");
newLi1.innerHTML = "append";
ol.append(newLi1);

var newLi2 = document.createElement("li");
newLi2.innerHTML = "prepend";
ol.prepend(newLi2);

ol.before("before");
ol.after("after");
