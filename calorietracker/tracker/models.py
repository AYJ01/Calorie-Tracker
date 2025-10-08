from django.db import models
from django.contrib.auth.models import User

class UserProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    age = models.PositiveIntegerField(null=True,blank=True)
    weight = models.FloatField(null=True,blank=True)
    height = models.FloatField(null=True,blank=True)
    sex = models.CharField(max_length=10,null=True,blank=True)
    activity_level = models.CharField(max_length=20,null=True,blank=True)
    nationality = models.CharField(max_length=50,null=True,blank=True)
    location = models.CharField(max_length=100,null=True,blank=True)
    job_type = models.CharField(max_length=100,null=True,blank=True)
    updated_at = models.DateTimeField(auto_now=True)
    rank = models.IntegerField(default=0,null=True,blank=True)

    def __str__(self):
        return self.user.username


class WieghtEntry(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    date = models.DateField()
    weight = models.FloatField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.date} - {self.weight}"

class CalorieEntry(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    date = models.DateField(auto_now_add=True)
    time = models.TimeField()
    food_item = models.CharField(max_length=255)
    how_much = models.CharField(max_length=100,null=True,blank=True,default="1 serving")
    calories = models.FloatField(null=True,blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.date} - {self.calories}"

class ExerciseEntry(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    date = models.DateField(auto_now_add=True)
    time = models.TimeField()
    exercise_type = models.CharField(max_length=255)
    duration_minutes = models.FloatField(null=True,blank=True)
    calories_burned = models.FloatField(null=True,blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.date} - {self.exercise_type}"
    
class WaterIntakeEntry(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    date = models.DateField(auto_now_add=True)
    time = models.TimeField()
    amount_liters = models.FloatField(null=True,blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.date} - {self.amount_liters}L"

class SleepEntry(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    date = models.DateField(auto_now_add=True)
    sleep_start = models.TimeField()
    sleep_end = models.TimeField()
    total_hours = models.FloatField(null=True,blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.date} - {self.total_hours} hours"

class goals(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    plan_type = models.CharField(max_length=100)
    target_weight = models.FloatField(null=True,blank=True)
    target_calories_per_day = models.FloatField(null=True,blank=True)
    start_date = models.DateField(auto_now_add=True)
    end_date = models.DateField(null=True,blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    is_active = models.BooleanField(default=True)
    completed = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.user.username} - {self.plan_type} - Active: {self.is_active}"

class Notes(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    date = models.DateField(auto_now_add=True)
    time = models.TimeField(auto_now_add=True)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.user.username} - {self.date} - Note ID: {self.id}"