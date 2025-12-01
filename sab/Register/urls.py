from django.urls import path
from . import views
urlpatterns=[
path("message/",views.msg),
path("login/",views.login),
path("reg/",views.regdata),
path("files/",views.file),
path("get/",views.getalldata),
path("del/",views.deletedata),
path("upd/",views.updatedata),
]