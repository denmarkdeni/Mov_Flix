from django import forms
from .models import Snack

class SnackForm(forms.ModelForm):
    class Meta:
        model = Snack
        # fields = ["name","price","available","kind"]
        fields = "__all__"
        # exclude = ["available","kind"]
    