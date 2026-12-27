import fs from 'node:fs';import{execSync}from'node:child_process';
const run=c=>execSync(c,{stdio:'inherit'});
fs.copyFileSync('node_modules/three/build/three.min.js','www/three.min.js');
if(!fs.existsSync('android'))run('npx cap add android');
const m='android/app/src/main/AndroidManifest.xml';let x=fs.readFileSync(m,'utf8');
if(!x.includes('screenOrientation'))x=x.replace('<activity','<activity android:screenOrientation="sensorLandscape"');fs.writeFileSync(m,x);
fs.writeFileSync('android/app/src/main/java/com/lasthope/fallenworld/MainActivity.java',`package com.lasthope.fallenworld;
import android.view.View;
import com.getcapacitor.BridgeActivity;
public class MainActivity extends BridgeActivity {
  @Override public void onWindowFocusChanged(boolean f) {
    super.onWindowFocusChanged(f);
    if (f) getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
  }
}
`);
run('npx cap sync android');console.log('Selesai. Buka dengan: npx cap open android');
