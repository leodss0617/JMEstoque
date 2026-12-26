package com.example

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.Context
import android.content.Intent
import android.widget.RemoteViews

class JMEstoqueWidgetProvider : AppWidgetProvider() {
    override fun onUpdate(context: Context, manager: AppWidgetManager, ids: IntArray) {
        ids.forEach { id -> manager.updateAppWidget(id, views(context)) }
    }
    private fun views(context: Context): RemoteViews = RemoteViews(context.packageName, R.layout.widget_jm_estoque).also {
        it.setOnClickPendingIntent(R.id.widget_gas, pending(context, PRODUCT_GAS, 101))
        it.setOnClickPendingIntent(R.id.widget_agua, pending(context, PRODUCT_AGUA, 102))
        it.setOnClickPendingIntent(R.id.widget_farmacia, pending(context, PRODUCT_FARMACIA, 103))
        it.setOnClickPendingIntent(R.id.widget_lancar, pending(context, PRODUCT_ALL, 104))
    }
    private fun pending(context: Context, product: String, requestCode: Int): PendingIntent {
        val intent = Intent(context, MainActivity::class.java).apply {
            action = ACTION_OPEN_LANCAMENTO
            putExtra(EXTRA_PRODUCT, product)
            flags = Intent.FLAG_ACTIVITY_CLEAR_TOP or Intent.FLAG_ACTIVITY_SINGLE_TOP
        }
        return PendingIntent.getActivity(context, requestCode, intent, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
    }
    companion object {
        const val ACTION_OPEN_LANCAMENTO = "com.aistudio.jmestoque.OPEN_LANCAMENTO"
        const val EXTRA_PRODUCT = "jm_product"
        const val PRODUCT_GAS = "gas"
        const val PRODUCT_AGUA = "agua"
        const val PRODUCT_FARMACIA = "farmacia"
        const val PRODUCT_ALL = "all"
    }
}
