from django.db import models

class regform(models.Model):
    firstname=models.CharField(max_length=50,null=True)
    lastname=models.CharField(max_length=50,null=True)
    email=models.EmailField(unique=True,null=True)
    password=models.CharField(max_length=50,null=True)
    confirmpassword=models.CharField(max_length=50,null=True)
    registerno=models.CharField(max_length=50,null=True)
    phone=models.CharField(max_length=50,null=True)
    address=models.TextField(null=True)


class FileUpload(models.Model):
    email=models.EmailField(unique=True)
    queries=models.TextField()
    documents=models.FileField(upload_to="doc/",blank=True,null=True)
    image=models.ImageField(upload_to="img/",blank=True,null=True)
    medialink=models.URLField(max_length=300,blank=True,null=True)