package com.aniketdev.pawscape.arrow;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(PawscapeSigGuardPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
