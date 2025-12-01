from django.shortcuts import render
from django.http import HttpResponse,JsonResponse
import json
from .models import regform,FileUpload
from django.views.decorators.csrf import csrf_exempt

def add(request):
    return HttpResponse("<h1>this is my first Django project</h1>")
@csrf_exempt
def msg(request):
    return HttpResponse("<h2>welcome to your page</h2>")
@csrf_exempt
def regdata(request):
    if request.method=='POST':
        data=json.loads(request.body.decode("Utf-8"))
        firstname=data.get("firstname")
        lastname=data.get("lastname")
        email=data.get("email")
        password=data.get("password")
        confirmpassword=data.get("confirmpassword")
        registerno=data.get("registerno")
        phone=data.get("phone")
        address=data.get("address")
            
        regform.objects.create(
            firstname=firstname,
            lastname=lastname,
            email=email,
            password=password,
            confirmpassword=confirmpassword,
            registerno=registerno,
            phone=phone,
            address=address
        )
        return JsonResponse({"Message":"registered successfully"})
    return JsonResponse({"Errors":"only POST method is allowed."})
@csrf_exempt
def login(request):
    if request .method=="POST":
        data=json.loads(request.body.decode("utf-8"))
        email=data.get("email")
        password=data.get("password")
        regform.objects.filter(
            email=email,
            password=password
        )
        return JsonResponse({"message":"Login successfully"})
    else:
        return JsonResponse({"Errors":"Already in use"})
        return JsonResponse({"Error":"Only POST method is allowed."})
@csrf_exempt
def file(request):
            if request.method=="POST":
                email=request.POST.get("email")
                queries=request.POST.get("queries")
                document=request.FILES.get("document")
                image=request.FILES.get("image")
                medialink=request.POST.get("medialink")
                FieldUpload.objects.create(
                        email=email,
                        queries=queries,
                        document=document,
                        image=image,
                        medialink=medialink

            )
            
                return JsonResponse({"Message":"File upload sucessfully"})
            return JsonResponse({"error":"Only Post method is allow"})

@csrf_exempt
def getalldata(request):
    if request.method=="GET":
        users=regform.objects.all()
        data=[]
        for user in users:
            data.append({
                "firstname":user.firstname,
                "lastname":user.lastname,
                "email":user.email,
                "password":user.password,
                "confirmpassword":user.confirmpassword,
                "registerno":user.registerno,
                "phone":user.phone,
                "address":user.address
            })
        print(users)
        return JsonResponse({"data":users})
    return JsonResponse({"error":"Get Method"})

@csrf_exempt
def deletedata(request):
    if request.method=='DELETE':
        data=json.loads(request.body.decode("utf-8"))
        email=data.get("email")
        user=regform.objects.filter(email=email)
        if user.exists():
            user.delete()
            return JsonResponse({"Message":"Deleted successfully."})
        else:
            return JsonResponse({"Error":"Not founded"})
    return JsonResponse({"Error":"only DELETE method is allow"})

@csrf_exempt
def updatedata(request):
    if request.method=='PUT':
        data=json.loads(request.body.decode("utf-8"))
        email=data.get("email")
        user=regform.objects.filter(email=email).update(
            firstname=data.get("firstname"),
            lastname=data.get("lastname"),
            password=data.get("password"),
            confirmpassword=data.get("confirmpassword"),
            registerno=data.get("registerno"),
            phone=data.get("phone"),
            address=data.get("address")
        )
        return JsonResponse({"Message":"Deleted successfully."})
    return JsonResponse({"Error":"only DELETE method is allow"})
    