# Release R8 configuration for KAVENRIDGE GROUP OF INDUSTRIES

-assumenosideeffects class android.util.Log {
    public static boolean isLoggable(java.lang.String, int);
    public static int v(...);
    public static int d(...);
    public static int i(...);
    public static int w(...);
    public static int e(...);
}

-keepattributes SourceFile,LineNumberTable
-renamesourcefileattribute SourceFile

-keepclassmembers class * {
    @androidx.annotation.Keep <methods>;
}

-dontwarn kotlinx.coroutines.**
-dontwarn androidx.datastore.**
