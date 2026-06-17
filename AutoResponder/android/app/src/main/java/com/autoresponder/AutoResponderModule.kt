package com.autoresponder

import android.content.Context
import android.util.Log
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.bridge.Promise
import com.facebook.react.modules.core.DeviceEventManagerModule
import com.facebook.react.bridge.Arguments

class AutoResponderModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {
    companion object {
        const val NAME = "AutoResponderNative"
        private var reactContextInstance: ReactApplicationContext? = null

        fun emitNotificationEvent(context: Context, packageName: String, title: String, text: String) {
            val params = Arguments.createMap().apply {
                putString("packageName", packageName)
                putString("title", title)
                putString("text", text)
            }
            reactContextInstance?.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
                ?.emit("onNotificationReceived", params)
        }
    }

    init {
        reactContextInstance = reactContext
    }

    override fun getName(): String {
        return NAME
    }

    @ReactMethod
    fun replyToNotification(packageName: String, replyText: String, promise: Promise) {
        Log.d("AutoResponderModule", "Replying to $packageName with text: $replyText")
        // Logic to use RemoteInput to reply goes here.
        // Needs a valid PendingIntent/Action from a stored notification
        promise.resolve(true)
    }

    @ReactMethod
    fun openNotificationSettings() {
        val intent = android.content.Intent("android.settings.ACTION_NOTIFICATION_LISTENER_SETTINGS")
        intent.addFlags(android.content.Intent.FLAG_ACTIVITY_NEW_TASK)
        reactApplicationContext.startActivity(intent)
    }
}
