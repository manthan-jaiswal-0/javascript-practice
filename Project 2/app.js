var app=angular.module("employeeApp",[]);
app.controller("MainCtrl",function($scope){
$scope.employee={skills:[""]};
$scope.confirm="";
$scope.show=false;
$scope.countries=["India","USA"];
$scope.map={India:["Maharashtra","Delhi","Gujarat"],USA:["California","Texas","Florida"]};
$scope.states=[];
$scope.employees=JSON.parse(localStorage.getItem("employees")||"[]");

$scope.updateStates=function(){ $scope.states=$scope.map[$scope.employee.country]||[]; };

$scope.addSkill=function(){ $scope.employee.skills.push(""); };
$scope.removeSkill=function(i){ $scope.employee.skills.splice(i,1); };

$scope.checkStrength=function(){
let p=$scope.employee.password||"",s=0;
if(p.length>=8)s++;
if(/[A-Z]/.test(p))s++;
if(/[a-z]/.test(p))s++;
if(/[0-9]/.test(p))s++;
if(/[^A-Za-z0-9]/.test(p))s++;
$scope.strength=["Very Weak","Weak","Fair","Good","Strong","Excellent"][s];
};

$scope.$watch("employee",function(){
let total=10,done=0;
["name","email","phone","password","dob","gender","country","state","about"].forEach(f=>{if($scope.employee[f])done++;});
if($scope.employee.accept)done++;
$scope.progress=done/total*100;
},true);

$scope.preview=function(input){
const f=input.files[0];
if(!f)return;
const r=new FileReader();
r.onload=function(e){$scope.$apply(()=>{$scope.employee.image=e.target.result;});};
r.readAsDataURL(f);
};

$scope.save=function(){
if($scope.confirm!==$scope.employee.password){alert("Passwords do not match");return;}
let idx=$scope.editIndex;
if(idx>=0){$scope.employees[idx]=angular.copy($scope.employee);$scope.editIndex=-1;}
else{$scope.employees.push(angular.copy($scope.employee));}
localStorage.setItem("employees",JSON.stringify($scope.employees));
alert("Employee saved successfully");
$scope.employee={skills:[""]};$scope.confirm="";
};

$scope.edit=function(i){$scope.employee=angular.copy($scope.employees[i]);$scope.editIndex=i;};
$scope.del=function(i){$scope.employees.splice(i,1);localStorage.setItem("employees",JSON.stringify($scope.employees));};
});
