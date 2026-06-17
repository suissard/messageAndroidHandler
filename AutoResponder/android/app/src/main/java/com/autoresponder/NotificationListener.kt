package com.autoresponder

import android.app.Notification
import android.content.Intent
import android.os.Bundle
import android.service.notification.NotificationListenerService
import android.service.notification.StatusBarNotification
import android.util.Log
import com.facebook.react.HeadlessJsTaskService
import com.facebook.react.bridge.Arguments
import com.facebook.react.jstasks.HeadlessJsTaskConfig
import android.app.RemoteInput

class NotificationListener : NotificationListenerService() {
    companion object {
        private const val TAG = "NotificationListener"
    }

    override fun onNotificationPosted(sbn: StatusBarNotification) {
        val packageName = sbn.packageName
        val extras = sbn.notification.extras
        val title = extras.getString(Notification.EXTRA_TITLE) ?: ""
        val text = extras.getCharSequence(Notification.EXTRA_TEXT)?.toString() ?: ""

        Log.d(TAG, "Notification received from: $packageName, Title: $title, Text: $text")

        // Store active notifications to reply later if needed (in a more complex implementation)
        // Here we just send it to JS

        val eventData = Arguments.createMap().apply {
            putString("packageName", packageName)
            putString("title", title)
            putString("text", text)
        }

        // We should send this to JS thread.
        // For simplicity we will emit event from our module, so we need to pass this to module or
        // use Headless JS if app is in background.
        AutoResponderModule.emitNotificationEvent(applicationContext, packageName, title, text)
    }

    override fun onNotificationRemoved(sbn: StatusBarNotification) {
        // Handle removal if needed
    }
}
